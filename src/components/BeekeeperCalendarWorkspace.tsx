import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  BellRing,
  CalendarDays,
  Check,
  CheckSquare,
  Clock,
  Grid2x2,
  Plus,
  RotateCcw,
  Search,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  AlertTriangle,
} from 'lucide-react';
import { Language } from '../types';
import {
  AlmanacSeasonId,
  AlmanacTask,
  getAlmanacSeasons,
  getBeekeeperAlmanac,
  getBeekeeperAlmanacCredit,
} from '../data/beekeeperAlmanacData';

interface BeekeeperCalendarWorkspaceProps {
  lang: Language;
  onBack: () => void;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

interface CustomReminder {
  id: string;
  title: string;
  dueAt: string; // YYYY-MM-DDTHH:mm
  fired: boolean;
}

interface AlmanacPersistedState {
  alertsEnabled: boolean;
  soundEnabled: boolean;
  completedTaskIds: string[];
  lastWeeklyInspectionIso: string | null;
  lastBiweeklyWaterIso: string | null;
  customReminders: CustomReminder[];
}

const STORAGE_KEY = 'beekeeper_almanac_state_v1';

function pick(
  lang: Language,
  ar: string,
  en: string,
  fr?: string,
  es?: string,
  de?: string,
  zh?: string
): string {
  switch (lang) {
    case 'ar':
      return ar;
    case 'fr':
      return fr || en;
    case 'es':
      return es || en;
    case 'de':
      return de || en;
    case 'zh':
      return zh || en;
    default:
      return en;
  }
}

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [587.33, 880]; // D5 -> A5 pleasant alert chime
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.14);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.36);
    });
  } catch {
    // Audio playback blocked before user gesture
  }
}

function loadState(): AlmanacPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AlmanacPersistedState>;
      return {
        alertsEnabled: parsed.alertsEnabled ?? true,
        soundEnabled: parsed.soundEnabled ?? true,
        completedTaskIds: Array.isArray(parsed.completedTaskIds) ? parsed.completedTaskIds : [],
        lastWeeklyInspectionIso: parsed.lastWeeklyInspectionIso ?? null,
        lastBiweeklyWaterIso: parsed.lastBiweeklyWaterIso ?? null,
        customReminders: Array.isArray(parsed.customReminders) ? parsed.customReminders : [],
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    alertsEnabled: true,
    soundEnabled: true,
    completedTaskIds: [],
    lastWeeklyInspectionIso: null,
    lastBiweeklyWaterIso: null,
    customReminders: [],
  };
}

function daysBetweenNow(iso: string | null): number | null {
  if (!iso) return null;
  const diffMs = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export const BeekeeperCalendarWorkspace: React.FC<BeekeeperCalendarWorkspaceProps> = ({
  lang,
  onBack,
  onToast,
}) => {
  const currentMonth = new Date().getMonth() + 1; // 1..12
  const [state, setState] = useState<AlmanacPersistedState>(loadState);
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>(currentMonth);
  const [seasonFilter, setSeasonFilter] = useState<'all' | AlmanacSeasonId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [browserPermission, setBrowserPermission] = useState<NotificationPermission | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  });

  // Custom reminder form state
  const todayStr = new Date().toISOString().slice(0, 10);
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderDate, setNewReminderDate] = useState(todayStr);
  const [newReminderTime, setNewReminderTime] = useState('09:00');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const credit = useMemo(() => getBeekeeperAlmanacCredit(lang), [lang]);
  const seasons = useMemo(() => getAlmanacSeasons(lang), [lang]);
  const almanac = useMemo(() => getBeekeeperAlmanac(lang), [lang]);

  const currentMonthData = useMemo(
    () => almanac.find((m) => m.monthIndex === currentMonth) || almanac[0],
    [almanac, currentMonth]
  );

  const pendingCurrentTasks = useMemo(
    () => currentMonthData.tasks.filter((t) => !state.completedTaskIds.includes(t.id)),
    [currentMonthData, state.completedTaskIds]
  );

  const triggerSystemAlert = useCallback(
    (title: string, body: string, withSound = true) => {
      onToast(`${title}: ${body}`, 'info');
      if (withSound && state.soundEnabled) {
        playGentleChime();
      }
      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification(title, { body });
        } catch {
          // Some embedded frames forbid direct Notification constructor
        }
      }
    },
    [onToast, state.soundEnabled]
  );

  // Automatic check for due custom reminders every 30s when alerts are enabled
  useEffect(() => {
    if (!state.alertsEnabled) return;
    const checkDue = () => {
      const nowMs = Date.now();
      let changed = false;
      const updated = state.customReminders.map((rem) => {
        if (!rem.fired && new Date(rem.dueAt).getTime() <= nowMs) {
          changed = true;
          triggerSystemAlert(
            pick(lang, 'تذكير روزنامة النحال', 'Beekeeper Calendar Reminder'),
            rem.title
          );
          return { ...rem, fired: true };
        }
        return rem;
      });
      if (changed) {
        setState((prev) => ({ ...prev, customReminders: updated }));
      }
    };

    checkDue();
    const timer = window.setInterval(checkDue, 30000);
    return () => window.clearInterval(timer);
  }, [state.alertsEnabled, state.customReminders, lang, triggerSystemAlert]);

  const handleRequestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      onToast(
        pick(
          lang,
          'إشعارات النظام غير مدعومة في هذا الإطار — التنبيهات الصوتية وداخل التطبيق مفعّلة بالكامل.',
          'System push notifications are unavailable here — in-app & audio alerts remain active.'
        ),
        'info'
      );
      return;
    }

    try {
      const perm = await Notification.requestPermission();
      setBrowserPermission(perm);
      if (perm === 'granted') {
        setState((prev) => ({ ...prev, alertsEnabled: true }));
        triggerSystemAlert(
          pick(lang, 'تم تفعيل تنبيهات النحال بنجاح 🔔', 'Beekeeper Alerts Enabled 🔔'),
          pendingCurrentTasks[0]?.alertMessage || currentMonthData.summary
        );
      } else {
        onToast(
          pick(
            lang,
            'تم اختيار التنبيهات داخل التطبيق فقط. يمكنك تفعيل إشعارات المتصفح من إعدادات الموقع لاحقاً.',
            'Using in-app alerts. You can enable browser notifications in site settings anytime.'
          ),
          'info'
        );
      }
    } catch {
      onToast(
        pick(lang, 'التنبيهات الداخلية والصوتية نشطة داخل الصفحة.', 'In-app and audio alerts are active.'),
        'info'
      );
    }
  };

  const handleTestAlertNow = () => {
    const sampleTask = pendingCurrentTasks[0] || currentMonthData.tasks[0];
    triggerSystemAlert(
      `${pick(lang, 'تنبيه النحال — شهر', 'Apiary Alert —')} ${currentMonthData.monthName}`,
      sampleTask.alertMessage
    );
  };

  const handleToggleTask = (taskId: string) => {
    setState((prev) => {
      const exists = prev.completedTaskIds.includes(taskId);
      const nextCompleted = exists
        ? prev.completedTaskIds.filter((id) => id !== taskId)
        : [...prev.completedTaskIds, taskId];
      return { ...prev, completedTaskIds: nextCompleted };
    });
  };

  const handleMarkWeeklyDone = () => {
    setState((prev) => ({ ...prev, lastWeeklyInspectionIso: new Date().toISOString() }));
    onToast(
      pick(lang, 'تم تسجيل الفحص الأسبوعي اليوم — التذكير القادم بعد 7 أيام.', 'Weekly hive check logged — next reminder in 7 days.'),
      'success'
    );
  };

  const handleMarkWaterDone = () => {
    setState((prev) => ({ ...prev, lastBiweeklyWaterIso: new Date().toISOString() }));
    onToast(
      pick(lang, 'تم تسجيل تجديد الماء والفحص النصفي — التذكير القادم بعد 15 يوماً.', '15-day water & apiary check logged — next reminder in 15 days.'),
      'success'
    );
  };

  const handleAddCustomReminder = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newReminderTitle.trim();
    if (!title) {
      onToast(pick(lang, 'أدخل عنوان المهمة للتنبيه', 'Enter a reminder title'), 'error');
      return;
    }
    const newItem: CustomReminder = {
      id: `rem-${Date.now()}`,
      title,
      dueAt: `${newReminderDate}T${newReminderTime}`,
      fired: false,
    };
    setState((prev) => ({
      ...prev,
      alertsEnabled: true,
      customReminders: [newItem, ...prev.customReminders],
    }));
    setNewReminderTitle('');
    onToast(pick(lang, 'تم حفظ التنبيه المخصص بنجاح', 'Custom reminder scheduled'), 'success');
  };

  const handleQuickPinTaskReminder = (task: AlmanacTask) => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const newItem: CustomReminder = {
      id: `rem-${Date.now()}`,
      title: task.title,
      dueAt: `${tomorrow}T09:00`,
      fired: false,
    };
    setState((prev) => ({
      ...prev,
      alertsEnabled: true,
      customReminders: [newItem, ...prev.customReminders],
    }));
    onToast(
      pick(lang, 'تمت جدولة تنبيه لهذه المهمة لغداً 09:00 صباحاً 🔔', 'Task reminder pinned for tomorrow at 9:00 AM 🔔'),
      'success'
    );
  };

  const handleDeleteReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      customReminders: prev.customReminders.filter((r) => r.id !== id),
    }));
  };

  const handleResetAllTasks = () => {
    setState((prev) => ({ ...prev, completedTaskIds: [] }));
    onToast(pick(lang, 'تمت إعادة ضبط مهام السنة لبدء موسم جديد.', 'All yearly checklist items reset.'), 'info');
  };

  const weeklyDaysAgo = daysBetweenNow(state.lastWeeklyInspectionIso);
  const weeklyDueIn = weeklyDaysAgo === null ? 0 : Math.max(0, 7 - weeklyDaysAgo);
  const waterDaysAgo = daysBetweenNow(state.lastBiweeklyWaterIso);
  const waterDueIn = waterDaysAgo === null ? 0 : Math.max(0, 15 - waterDaysAgo);

  const visibleMonths = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return almanac.filter((m) => {
      if (seasonFilter !== 'all' && m.seasonId !== seasonFilter) return false;
      if (selectedMonth !== 'all' && !q && seasonFilter === 'all' && m.monthIndex !== selectedMonth) {
        return false;
      }
      if (!q) return true;
      const text = [m.monthName, m.seasonTitle, m.summary, ...m.tasks.map((t) => `${t.title} ${t.alertMessage}`)]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [almanac, seasonFilter, selectedMonth, searchQuery]);

  const totalTasksCount = useMemo(
    () => almanac.reduce((acc, m) => acc + m.tasks.length, 0),
    [almanac]
  );
  const completedCount = state.completedTaskIds.length;

  const BackChevron = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div id="beekeeper-almanac-workspace" className="space-y-5">
      {/* Top Bar — Clean Dedicated Almanac Header Only (No Feed Calculator) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              id="btn-back-from-beekeeper-almanac"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition cursor-pointer shrink-0"
            >
              <BackChevron className="size-3.5 text-amber-600" />
              <Grid2x2 className="size-3.5 text-slate-500" />
              <span>{pick(lang, 'كل الأيقونات', 'All Icons')}</span>
            </button>

            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {credit.title}
              </h1>
              <p className="text-xs text-slate-500 truncate mt-0.5">{credit.author}</p>
            </div>
          </div>

          {/* Alerts Control Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              id="btn-toggle-almanac-alerts"
              onClick={() =>
                setState((prev) => ({ ...prev, alertsEnabled: !prev.alertsEnabled }))
              }
              className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold border transition cursor-pointer ${
                state.alertsEnabled
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {state.alertsEnabled ? (
                <BellRing className="size-3.5 shrink-0" />
              ) : (
                <BellOff className="size-3.5 shrink-0" />
              )}
              <span>
                {state.alertsEnabled
                  ? pick(lang, 'التنبيهات مُفعّلة', 'Alerts Active')
                  : pick(lang, 'التنبيهات متوقفة', 'Alerts Muted')}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold border transition cursor-pointer ${
                state.soundEnabled
                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                  : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}
              title={pick(lang, 'صوت التنبيه', 'Notification Sound')}
            >
              {state.soundEnabled ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
              <span>{pick(lang, 'الصوت', 'Sound')}</span>
            </button>

            {browserPermission !== 'granted' && browserPermission !== 'unsupported' && (
              <button
                type="button"
                id="btn-enable-browser-notifications"
                onClick={handleRequestNotificationPermission}
                className="min-h-[42px] inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition cursor-pointer"
              >
                <Bell className="size-3.5 text-amber-600" />
                <span>{pick(lang, 'إشعارات المتصفح', 'Push Permissions')}</span>
              </button>
            )}

            <button
              type="button"
              id="btn-test-beekeeper-alert"
              onClick={handleTestAlertNow}
              className="min-h-[42px] inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-400 hover:bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 transition cursor-pointer"
            >
              <BellRing className="size-3.5" />
              <span>{pick(lang, 'اختبار التنبيه الآن', 'Test Alert')}</span>
            </button>
          </div>
        </div>

        {/* Live Telemetry & Recurring Check Intervals (Monospace Tabular) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Current Month Spotlight */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
            <div className="text-[11px] font-medium text-slate-500">
              {pick(lang, 'الشهر الحالي (تلقائي)', 'Active Calendar Month')}
            </div>
            <div className="text-base font-bold text-slate-900">
              {currentMonthData.monthName}
            </div>
            <div className="text-xs font-mono tabular-nums text-amber-700">
              {pendingCurrentTasks.length} {pick(lang, 'مهام غير منجزة هذا الشهر', 'tasks pending this month')}
            </div>
          </div>

          {/* Weekly 7-day Hive Inspection */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium text-slate-500">
                {pick(lang, 'مؤقت الفحص الأسبوعي (7 أيام)', 'Weekly Hive Check Timer')}
              </div>
              <div className="text-sm font-mono font-bold tabular-nums text-slate-900 mt-0.5">
                {weeklyDaysAgo === null
                  ? pick(lang, 'لم يُسجل فحص بعد', 'Not logged yet')
                  : weeklyDueIn === 0
                  ? pick(lang, 'مستحق الفحص اليوم!', 'Inspection due today!')
                  : pick(lang, `متبقي ${weeklyDueIn} أيام`, `Due in ${weeklyDueIn} days`)}
              </div>
            </div>
            <button
              type="button"
              onClick={handleMarkWeeklyDone}
              className="min-h-[38px] inline-flex items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 transition cursor-pointer"
            >
              ✓ {pick(lang, 'سجّل فحص الخلايا اليوم', 'Mark weekly check done today')}
            </button>
          </div>

          {/* Bi-weekly 15-day Water & Apiaries Timer */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium text-slate-500">
                {pick(lang, 'مؤقت الماء والفحص النصفي (15 يوماً)', '15-Day Water & Apiary Timer')}
              </div>
              <div className="text-sm font-mono font-bold tabular-nums text-slate-900 mt-0.5">
                {waterDaysAgo === null
                  ? pick(lang, 'لم يُسجل تجديد بعد', 'Not logged yet')
                  : waterDueIn === 0
                  ? pick(lang, 'مستحق التجديد اليوم!', 'Refresh due today!')
                  : pick(lang, `متبقي ${waterDueIn} يوماً`, `Due in ${waterDueIn} days`)}
              </div>
            </div>
            <button
              type="button"
              onClick={handleMarkWaterDone}
              className="min-h-[38px] inline-flex items-center justify-center rounded-lg border border-emerald-200/80 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 transition cursor-pointer"
            >
              ✓ {pick(lang, 'سجّل تجديد الماء اليوم', 'Mark 15-day check done today')}
            </button>
          </div>

          {/* Yearly Progress */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium text-slate-500">
                {pick(lang, 'إنجاز برنامج السنة', 'Annual Checklist Progress')}
              </div>
              <div className="text-base font-mono font-bold tabular-nums text-slate-900 mt-0.5">
                {completedCount} / {totalTasksCount} ({Math.round((completedCount / Math.max(1, totalTasksCount)) * 100)}%)
              </div>
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetAllTasks}
                className="min-h-[38px] inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:text-slate-900 transition cursor-pointer"
              >
                <RotateCcw className="size-3" />
                <span>{pick(lang, 'تصفير مهام الموسم', 'Reset season tasks')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Current Month Alert Banner (Active when alerts enabled & tasks pending) */}
      {state.alertsEnabled && pendingCurrentTasks.length > 0 && (
        <div
          id="active-beekeeper-alert-banner"
          className="rounded-2xl border border-amber-300 bg-amber-50/80 p-4 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <AlertTriangle className="size-4 text-amber-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  `تنبيهات هذا الشهر (${currentMonthData.monthName}) — أعمال واجبة الآن:`,
                  `Active Alerts for ${currentMonthData.monthName}:`
                )}
              </span>
            </div>
            <span className="text-xs font-mono tabular-nums text-amber-900">
              {pendingCurrentTasks.length} {pick(lang, 'مهام نشطة', 'pending')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {pendingCurrentTasks.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-xs text-slate-800 flex items-center justify-between gap-2"
              >
                <span className="leading-snug">{t.alertMessage}</span>
                <button
                  type="button"
                  onClick={() => handleToggleTask(t.id)}
                  className="min-h-[36px] shrink-0 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 cursor-pointer"
                >
                  {pick(lang, 'تم التنفيذ', 'Mark Done')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation: Seasons + 1..12 Months + Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* 5 Seasonal Phases */}
          <div className="flex flex-wrap gap-1.5">
            {seasons.map((s) => {
              const active = seasonFilter === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSeasonFilter(s.id);
                    if (s.id !== 'all') setSelectedMonth('all');
                  }}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={pick(lang, 'ابحث في الرزنامة (فاروا، كاندي، عاسلة، ورور)...', 'Search almanac (Varroa, candy, super)...')}
              className="w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none py-2 ps-9 pe-3 text-xs text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* 12 Month Switcher */}
        <div className="space-y-2 border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <CalendarDays className="size-3.5 text-amber-600" />
              <span>{pick(lang, 'اختر الشهر أو استعرض كل السنة:', 'Jump to Month (1–12) or View All:')}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSeasonFilter('all');
                setSelectedMonth(selectedMonth === 'all' ? currentMonth : 'all');
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                selectedMonth === 'all' && seasonFilter === 'all'
                  ? 'bg-amber-500 text-slate-950 border-amber-500'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {selectedMonth === 'all' && seasonFilter === 'all'
                ? pick(lang, `العودة للشهر الحالي (${currentMonthData.monthName})`, `Focus Current Month (${currentMonthData.monthName})`)
                : pick(lang, 'عرض كل الأشهر الـ 12 كاملة', 'Show All 12 Months')}
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5">
            {almanac.map((m) => {
              const isSelected = selectedMonth === m.monthIndex && seasonFilter === 'all';
              const isNow = m.monthIndex === currentMonth;
              const monthDoneCount = m.tasks.filter((t) => state.completedTaskIds.includes(t.id)).length;
              return (
                <button
                  key={m.monthIndex}
                  type="button"
                  id={`beekeeper-month-btn-${m.monthIndex}`}
                  onClick={() => {
                    setSeasonFilter('all');
                    setSearchQuery('');
                    setSelectedMonth(m.monthIndex);
                  }}
                  className={`min-h-[54px] rounded-lg border px-1.5 py-2 text-center transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-600 font-bold'
                      : isNow
                      ? 'bg-amber-50 text-amber-950 border-amber-300 font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-[11px] font-mono tabular-nums">
                    {m.monthIndex}
                    {isNow ? ' ★' : ''}
                  </div>
                  <div className="text-[11px] truncate">{m.monthName.split(' ')[0]}</div>
                  <div className="text-[10px] font-mono tabular-nums opacity-75 mt-0.5">
                    {monthDoneCount}/{m.tasks.length}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Month Cards & Checkable Tasks */}
        <div className="space-y-4 pt-2">
          {visibleMonths.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
              {pick(lang, 'لا توجد مهام مطابقة لكلمة البحث.', 'No calendar tasks match your search.')}
            </div>
          ) : (
            visibleMonths.map((month) => {
              const isCurrent = month.monthIndex === currentMonth;
              return (
                <article
                  key={month.monthIndex}
                  className={`rounded-xl border p-4 space-y-3 ${
                    isCurrent ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-[11px] font-mono font-semibold text-amber-700">
                        {month.seasonTitle}
                        {isCurrent ? ` · ${pick(lang, 'الشهر الحالي', 'Current Month')}` : ''}
                      </div>
                      <h2 className="text-base font-bold text-slate-900">{month.monthName}</h2>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-slate-500">
                      {month.tasks.filter((t) => state.completedTaskIds.includes(t.id)).length}/{month.tasks.length}{' '}
                      {pick(lang, 'مكتمل', 'done')}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{month.summary}</p>

                  <div className="space-y-2">
                    {month.tasks.map((task) => {
                      const done = state.completedTaskIds.includes(task.id);
                      return (
                        <div
                          key={task.id}
                          className={`rounded-xl border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition ${
                            done
                              ? 'border-emerald-200 bg-emerald-50/40'
                              : 'border-slate-200 bg-slate-50/50 hover:bg-white'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleTask(task.id)}
                            className="flex items-start gap-2.5 text-start flex-1 cursor-pointer"
                          >
                            {done ? (
                              <CheckSquare className="size-4 text-emerald-600 mt-0.5 shrink-0" />
                            ) : (
                              <Square className="size-4 text-slate-400 mt-0.5 shrink-0" />
                            )}
                            <div className="space-y-1">
                              <div
                                className={`text-xs sm:text-[13px] font-semibold leading-snug ${
                                  done ? 'line-through text-slate-500' : 'text-slate-900'
                                }`}
                              >
                                {task.title}
                              </div>
                              <div className="text-[11px] font-mono text-slate-500">
                                {task.cadenceLabel}
                              </div>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleQuickPinTaskReminder(task)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 shrink-0 cursor-pointer self-end sm:self-center"
                            title={pick(lang, 'تعيين تذكير لغداً الساعة 09:00', 'Schedule alert for tomorrow 9:00 AM')}
                          >
                            <Bell className="size-3 text-amber-600" />
                            <span>{pick(lang, 'ذكّرني غداً', 'Remind')}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      {/* Custom Apiary Reminders Scheduler */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Clock className="size-4 text-amber-600" />
            <span>{pick(lang, 'جدولة تنبيهاتك الخاصة للمنحل (توقيت مخصص)', 'Custom Apiary Reminder Alarms')}</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {pick(
              lang,
              'سجّل أي موعد (مثل: فحص ملكات الطرد، نزع أشرطة الفاروا، موعد وضع مصارف النحل قبل الفرز بـ 24س) وسيظهر لك التنبيه عند حلول الوقت.',
              'Schedule exact dates & times for swarm splits, Varroa strip removal, or 24h pre-harvest bee escapes.'
            )}
          </p>
        </div>

        <form onSubmit={handleAddCustomReminder} className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={newReminderTitle}
            onChange={(e) => setNewReminderTitle(e.target.value)}
            placeholder={pick(lang, 'مثال: وضع مصارف النحل قبل الفرز بـ 24 ساعة...', 'e.g., Install bee escapes 24h before harvest...')}
            className="md:col-span-5 min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none px-3 py-2 text-xs text-slate-800"
          />
          <input
            type="date"
            value={newReminderDate}
            onChange={(e) => setNewReminderDate(e.target.value)}
            className="md:col-span-3 min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none px-2.5 py-2 text-xs font-mono text-slate-800"
          />
          <input
            type="time"
            value={newReminderTime}
            onChange={(e) => setNewReminderTime(e.target.value)}
            className="md:col-span-2 min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-500 focus:outline-none px-2.5 py-2 text-xs font-mono text-slate-800"
          />
          <button
            type="submit"
            className="md:col-span-2 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-2 transition cursor-pointer"
          >
            <Plus className="size-3.5" />
            <span>{pick(lang, 'إضافة تنبيه', 'Add Alert')}</span>
          </button>
        </form>

        {state.customReminders.length > 0 && (
          <div className="space-y-2 pt-1">
            {state.customReminders.map((rem) => (
              <div
                key={rem.id}
                className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 text-xs ${
                  rem.fired
                    ? 'border-emerald-200 bg-emerald-50/50 text-slate-700'
                    : 'border-slate-200 bg-slate-50/60 text-slate-900'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-semibold truncate">{rem.title}</div>
                  <div className="text-[11px] font-mono tabular-nums text-slate-500 flex items-center gap-1.5 mt-0.5">
                    <span>{rem.dueAt.replace('T', ' · ')}</span>
                    {rem.fired && (
                      <span className="inline-flex items-center gap-0.5 text-emerald-700 font-semibold">
                        <Check className="size-3" />
                        {pick(lang, 'تم التنبيه', 'Triggered')}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteReminder(rem.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer shrink-0"
                  title={pick(lang, 'حذف', 'Delete')}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
