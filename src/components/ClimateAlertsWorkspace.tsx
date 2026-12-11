import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  BellOff,
  CheckCircle2,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Flame,
  Info,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Snowflake,
  Thermometer,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { Language } from '../types';
import {
  computeDewPoint,
  computeLivestockTHI,
  DailyForecastItem,
  decodeWmoWeatherLabel,
  detectClimateAlerts,
  FarmActivityId,
  getActivityClimateAdvice,
  getClimatePresets,
  getFarmActivities,
  mapSpeciesIdToActivity,
  WeatherMetrics,
} from '../data/climateAdvisoriesData';

interface ClimateAlertsWorkspaceProps {
  lang: Language;
  selectedSpeciesId?: string;
  onToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  onOpenActivityModule?: (activityId: FarmActivityId) => void;
}

interface PersistedClimatePrefs {
  activityId: FarmActivityId;
  locationName: string;
  lat: number;
  lon: number;
  alertsEnabled: boolean;
  soundEnabled: boolean;
  cachedWeather?: WeatherMetrics;
  cachedDaily?: DailyForecastItem[];
  lastUpdatedIso?: string;
}

interface GeocodingMatch {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
}

const CLIMATE_STORAGE_KEY = 'smart_feed_climate_prefs_v1';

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

function playHazardChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [660, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.08, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.22);
    });
  } catch {
    // Ignore autoplay restriction
  }
}

export const ClimateAlertsWorkspace: React.FC<ClimateAlertsWorkspaceProps> = ({
  lang,
  selectedSpeciesId,
  onToast,
  onOpenActivityModule,
}) => {
  const presets = useMemo(() => getClimatePresets(lang), [lang]);
  const activities = useMemo(() => getFarmActivities(lang), [lang]);
  const defaultPreset = presets[1] || presets[0]; // Guelma/Algiers default

  const [prefs, setPrefs] = useState<PersistedClimatePrefs>(() => {
    const mapped = mapSpeciesIdToActivity(selectedSpeciesId);
    try {
      const raw = localStorage.getItem(CLIMATE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedClimatePrefs;
        return {
          activityId: parsed.activityId || mapped,
          locationName: parsed.locationName || defaultPreset.label,
          lat: typeof parsed.lat === 'number' ? parsed.lat : defaultPreset.lat,
          lon: typeof parsed.lon === 'number' ? parsed.lon : defaultPreset.lon,
          alertsEnabled: parsed.alertsEnabled ?? true,
          soundEnabled: parsed.soundEnabled ?? false,
          cachedWeather: parsed.cachedWeather,
          cachedDaily: parsed.cachedDaily,
          lastUpdatedIso: parsed.lastUpdatedIso,
        };
      }
    } catch {
      // Ignore storage error
    }
    return {
      activityId: mapped,
      locationName: defaultPreset.label,
      lat: defaultPreset.lat,
      lon: defaultPreset.lon,
      alertsEnabled: true,
      soundEnabled: false,
      cachedWeather: defaultPreset.fallbackWeather,
      cachedDaily: [],
    };
  });

  const [weather, setWeather] = useState<WeatherMetrics>(
    () => prefs.cachedWeather || defaultPreset.fallbackWeather
  );
  const [dailyForecast, setDailyForecast] = useState<DailyForecastItem[]>(
    () => prefs.cachedDaily || []
  );
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [isLiveSource, setIsLiveSource] = useState(false);
  const [isSimulationMode, setIsSimulationMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GeocodingMatch[]>([]);
  const [isSearchingCity, setIsSearchingCity] = useState(false);
  const [notifPermission, setNotifPermission] = useState<string>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'unsupported';
  });

  const lastAlertKeyRef = useRef<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(CLIMATE_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore
    }
  }, [prefs]);

  const fetchLiveWeather = useCallback(
    async (lat: number, lon: number, locationLabel?: string, silent = false) => {
      setIsLoadingWeather(true);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_gusts_10m_max,uv_index_max,et0_fao_evapotranspiration&timezone=auto&forecast_days=7`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather API unavailable');
        const data = await res.json();

        const current = data.current || {};
        const daily = data.daily || {};

        const nextWeather: WeatherMetrics = {
          tempCurrent: Number(current.temperature_2m ?? 18),
          tempMin: Number(daily.temperature_2m_min?.[0] ?? current.temperature_2m ?? 10),
          tempMax: Number(daily.temperature_2m_max?.[0] ?? current.temperature_2m ?? 22),
          humidity: Number(current.relative_humidity_2m ?? 60),
          windSpeed: Number(current.wind_speed_10m ?? 12),
          windGust: Number(
            Math.max(Number(current.wind_gusts_10m ?? 15), Number(daily.wind_gusts_10m_max?.[0] ?? 15))
          ),
          rainMm: Number(
            Math.max(Number(current.precipitation ?? 0), Number(daily.precipitation_sum?.[0] ?? 0))
          ),
          uvMax: Number(daily.uv_index_max?.[0] ?? 5),
          et0Mm: Number(daily.et0_fao_evapotranspiration?.[0] ?? 3.0),
          weatherCode: Number(current.weather_code ?? 1),
        };

        const nextDaily: DailyForecastItem[] = Array.isArray(daily.time)
          ? daily.time.slice(0, 7).map((dateIso: string, idx: number) => ({
              dateIso,
              tempMin: Number(daily.temperature_2m_min?.[idx] ?? nextWeather.tempMin),
              tempMax: Number(daily.temperature_2m_max?.[idx] ?? nextWeather.tempMax),
              rainMm: Number(daily.precipitation_sum?.[idx] ?? 0),
              windGustMax: Number(daily.wind_gusts_10m_max?.[idx] ?? 15),
              et0Mm: Number(daily.et0_fao_evapotranspiration?.[idx] ?? 2.5),
              weatherCode: Number(daily.weather_code?.[idx] ?? 1),
            }))
          : [];

        const nowIso = new Date().toISOString();
        setWeather(nextWeather);
        setDailyForecast(nextDaily);
        setIsLiveSource(true);
        setIsSimulationMode(false);

        setPrefs((prev) => ({
          ...prev,
          lat,
          lon,
          locationName: locationLabel || prev.locationName,
          cachedWeather: nextWeather,
          cachedDaily: nextDaily,
          lastUpdatedIso: nowIso,
        }));

        if (!silent) {
          onToast(
            pick(lang, 'تم تحديث بيانات المناخ المباشرة بنجاح', 'Live weather forecast updated'),
            'success'
          );
        }
      } catch {
        setIsLiveSource(false);
        if (!silent) {
          onToast(
            pick(
              lang,
              'تعذر الاتصال بخدمة الطقس الآن — يتم عرض البيانات المحلية ويمكنك التعديل يدوياً.',
              'Offline fallback active — showing cached climate metrics & manual simulator.'
            ),
            'info'
          );
        }
      } finally {
        setIsLoadingWeather(false);
      }
    },
    [lang, onToast]
  );

  // Fetch live forecast on initial mount if stale (> 30 min) or no daily forecast
  useEffect(() => {
    const stale =
      !prefs.lastUpdatedIso ||
      Date.now() - new Date(prefs.lastUpdatedIso).getTime() > 30 * 60 * 1000 ||
      !prefs.cachedDaily?.length;
    if (stale) {
      fetchLiveWeather(prefs.lat, prefs.lon, prefs.locationName, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      onToast(
        pick(lang, 'تحديد الموقع GPS غير مدعوم في هذا المتصفح', 'GPS geolocation not supported here'),
        'error'
      );
      return;
    }
    setIsLoadingWeather(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const label = `${pick(lang, 'موقعي (GPS)', 'My GPS Location')} (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
        fetchLiveWeather(lat, lon, label, false);
      },
      () => {
        setIsLoadingWeather(false);
        onToast(
          pick(lang, 'تعذر الوصول لموقع GPS — يمكنك البحث عن مدينتك أو اختيار منطقة.', 'Could not read GPS — please search your city or pick a region.'),
          'error'
        );
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleSearchCity = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q.length < 2) return;
    setIsSearchingCity(true);
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=${lang === 'ar' ? 'ar' : lang === 'fr' ? 'fr' : 'en'}&format=json`
      );
      const data = await res.json();
      setSearchResults(Array.isArray(data.results) ? data.results : []);
      if (!data.results?.length) {
        onToast(pick(lang, 'لم يتم العثور على المدينة المطلوبة', 'No matching city found'), 'info');
      }
    } catch {
      onToast(pick(lang, 'البحث عن المدن يتطلب اتصالاً بالإنترنت', 'City search requires internet access'), 'error');
    } finally {
      setIsSearchingCity(false);
    }
  };

  const handleSelectCity = (match: GeocodingMatch) => {
    const label = [match.name, match.admin1, match.country].filter(Boolean).join(' · ');
    setSearchResults([]);
    setSearchQuery('');
    fetchLiveWeather(match.latitude, match.longitude, label, false);
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = presets.find((p) => p.id === presetId);
    if (!preset) return;
    setSearchResults([]);
    setWeather(preset.fallbackWeather);
    fetchLiveWeather(preset.lat, preset.lon, preset.label, false);
  };

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      onToast(
        pick(lang, 'متصفحك يدعم التنبيهات الصوتية وداخل الشاشة فقط.', 'Browser push alerts unavailable; in-app & audio alerts active.'),
        'info'
      );
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === 'granted') {
        new Notification(pick(lang, 'تنبيهات المناخ الفلاحية مفعّلة', 'Farm Climate Alerts Enabled'), {
          body: advice.headline,
        });
        onToast(pick(lang, 'تم تفعيل إشعارات المناخ على جهازك بنجاح', 'Device climate notifications enabled'), 'success');
      } else {
        onToast(pick(lang, 'تم رفض إذن الإشعارات؛ التنبيهات الصوتية والمرئية تعمل داخل التطبيق.', 'Permission declined; in-app & audio alerts remain active.'), 'info');
      }
    } catch {
      // Ignore
    }
  };

  const alerts = useMemo(() => detectClimateAlerts(weather, lang), [weather, lang]);
  const advice = useMemo(
    () => getActivityClimateAdvice(prefs.activityId, weather, lang),
    [prefs.activityId, weather, lang]
  );

  const thi = useMemo(
    () => computeLivestockTHI(weather.tempMax, weather.humidity),
    [weather.tempMax, weather.humidity]
  );
  const dewPoint = useMemo(
    () => computeDewPoint(weather.tempCurrent, weather.humidity),
    [weather.tempCurrent, weather.humidity]
  );

  // Trigger alert chime / browser notification when critical hazard state activates
  useEffect(() => {
    if (!prefs.alertsEnabled) return;
    const criticalAlerts = alerts.filter((a) => a.severity === 'critical');
    if (criticalAlerts.length === 0) return;

    const sig = `${prefs.activityId}|${criticalAlerts.map((a) => a.id).join(',')}|${Math.round(weather.tempMin)}|${Math.round(weather.tempMax)}|${Math.round(weather.windGust)}`;
    if (lastAlertKeyRef.current === sig) return;
    lastAlertKeyRef.current = sig;

    if (prefs.soundEnabled) {
      playHazardChime();
    }
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted' &&
      isSimulationMode
    ) {
      try {
        new Notification(advice.headline, { body: advice.actions[0] || criticalAlerts[0].summary });
      } catch {
        // Ignore
      }
    }
  }, [alerts, advice, prefs.alertsEnabled, prefs.soundEnabled, prefs.activityId, weather, isSimulationMode]);

  const applyScenario = (scenario: 'frost' | 'heatwave' | 'gale' | 'humid' | 'ideal') => {
    setIsSimulationMode(true);
    setIsLiveSource(false);
    if (scenario === 'frost') {
      setWeather({ tempCurrent: 2, tempMin: -2, tempMax: 8, humidity: 70, windSpeed: 12, windGust: 20, rainMm: 0, uvMax: 3, et0Mm: 1.2, weatherCode: 71 });
    } else if (scenario === 'heatwave') {
      setWeather({ tempCurrent: 39, tempMin: 24, tempMax: 42, humidity: 24, windSpeed: 26, windGust: 44, rainMm: 0, uvMax: 10, et0Mm: 7.4, weatherCode: 0 });
    } else if (scenario === 'gale') {
      setWeather({ tempCurrent: 15, tempMin: 11, tempMax: 17, humidity: 84, windSpeed: 42, windGust: 68, rainMm: 38, uvMax: 2, et0Mm: 1.4, weatherCode: 95 });
    } else if (scenario === 'humid') {
      setWeather({ tempCurrent: 21, tempMin: 16, tempMax: 24, humidity: 89, windSpeed: 8, windGust: 14, rainMm: 12, uvMax: 3, et0Mm: 1.5, weatherCode: 45 });
    } else {
      setWeather({ tempCurrent: 21, tempMin: 14, tempMax: 24, humidity: 55, windSpeed: 11, windGust: 18, rainMm: 0, uvMax: 5, et0Mm: 3.1, weatherCode: 0 });
    }
  };

  const activeActivityObj = activities.find((a) => a.id === prefs.activityId) || activities[0];
  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;
  const warningCount = alerts.filter((a) => a.severity === 'warning').length;

  return (
    <div className="space-y-4">
      {/* Header & Alert Telemetry Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="space-y-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <CloudSun className="size-5 text-sky-600 shrink-0" />
              <span className="truncate">
                {pick(lang, 'تنبيهات المناخ والنصائح حسب النشاط الفلاحي', 'Agricultural Climate Alerts & Activity Advisor', 'Alertes Météo & Conseils par Activité', 'Alertas Climáticas y Consejos Agrícolas', 'Agrar-Wetteralarme & Aktivitätsberatung', '农业气象预警与分行业作业指导')}
              </span>
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                <MapPin className="size-3.5 text-sky-600 shrink-0" />
                {prefs.locationName}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isSimulationMode
                  ? pick(lang, 'وضع المحاكاة الميدانية', 'Manual Simulation Mode')
                  : isLiveSource
                  ? pick(lang, 'رصد حي مباشر', 'Live Forecast')
                  : pick(lang, 'بيانات محفوظة محلياً', 'Cached Forecast')}
              </span>
              {prefs.lastUpdatedIso && !isSimulationMode && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {new Date(prefs.lastUpdatedIso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              id="btn-climate-gps"
              onClick={handleUseGps}
              disabled={isLoadingWeather}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-900 px-3.5 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap"
            >
              <Compass className={`size-4 text-sky-600 ${isLoadingWeather ? 'animate-spin' : ''}`} />
              <span>{pick(lang, 'موقعي GPS', 'Use GPS')}</span>
            </button>

            <button
              type="button"
              id="btn-climate-refresh"
              onClick={() => fetchLiveWeather(prefs.lat, prefs.lon, prefs.locationName, false)}
              disabled={isLoadingWeather}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`size-4 text-slate-600 ${isLoadingWeather ? 'animate-spin' : ''}`} />
              <span>{pick(lang, 'تحديث', 'Refresh')}</span>
            </button>

            <button
              type="button"
              id="btn-climate-toggle-alerts"
              onClick={() =>
                setPrefs((p) => ({ ...p, alertsEnabled: !p.alertsEnabled }))
              }
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                prefs.alertsEnabled
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              {prefs.alertsEnabled ? <Bell className="size-4 text-emerald-600" /> : <BellOff className="size-4 text-slate-400" />}
              <span>
                {prefs.alertsEnabled
                  ? pick(lang, 'التنبيهات مفعّلة', 'Alerts On')
                  : pick(lang, 'التنبيهات صامتة', 'Muted')}
              </span>
            </button>

            <button
              type="button"
              id="btn-climate-sound"
              onClick={() => {
                const next = !prefs.soundEnabled;
                setPrefs((p) => ({ ...p, soundEnabled: next }));
                if (next) playHazardChime();
              }}
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                prefs.soundEnabled
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
              title={pick(lang, 'صوت إنذار عند الخطر المناخي', 'Audio alarm on severe climate hazards')}
            >
              {prefs.soundEnabled ? <Volume2 className="size-4 text-amber-600" /> : <VolumeX className="size-4 text-slate-400" />}
              <span>{pick(lang, 'صوت الإنذار', 'Audio')}</span>
            </button>

            {notifPermission !== 'granted' && notifPermission !== 'unsupported' && (
              <button
                type="button"
                id="btn-climate-browser-notif"
                onClick={handleRequestNotifications}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-bold transition cursor-pointer whitespace-nowrap"
              >
                <Bell className="size-3.5 text-amber-300" />
                <span>{pick(lang, 'تفعيل إشعارات الجهاز', 'Enable Push Alerts')}</span>
              </button>
            )}
          </div>
        </div>

        {/* City Search + Regional Presets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <form onSubmit={handleSearchCity} className="lg:col-span-5 relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  id="input-climate-city-search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={pick(lang, 'ابحث عن ولايتك أو مدينتك (مثلاً: قالمة، سطيف، بسكرة)...', 'Search your city or province (e.g. Guelma, Algiers)...')}
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 ps-9 pe-3 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSearchingCity}
                className="min-h-[44px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
              >
                {isSearchingCity ? '...' : pick(lang, 'بحث', 'Search')}
              </button>
            </div>

            {searchResults.length > 0 && (
              <div className="mt-1.5 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 shadow-lg z-30 relative">
                {searchResults.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className="w-full min-h-[44px] px-3 py-2 text-start text-xs font-semibold text-slate-800 hover:bg-sky-50 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="truncate">
                      {[city.name, city.admin1, city.country].filter(Boolean).join(' · ')}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                      {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5">
            {presets.map((p) => {
              const isCurrent = Math.abs(prefs.lat - p.lat) < 0.05 && Math.abs(prefs.lon - p.lon) < 0.05 && !isSimulationMode;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p.id)}
                  className={`min-h-[38px] rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    isCurrent
                      ? 'border-sky-500 bg-sky-50 text-sky-900'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}

            <button
              type="button"
              id="btn-climate-toggle-sim"
              onClick={() => setIsSimulationMode((v) => !v)}
              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                isSimulationMode
                  ? 'border-amber-400 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal className="size-3.5 text-amber-600" />
              <span>{pick(lang, 'محاكاة / ضبط يدوي', 'Simulate / Manual')}</span>
            </button>
          </div>
        </div>

        {/* Manual Weather Override / Extreme Scenario Tester */}
        {isSimulationMode && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-amber-950">
                {pick(lang, 'اختبار السيناريوهات المناخية أو إدخال قراءة ميزان الحقل يدوياً:', 'Test Extreme Weather Scenarios or Enter Field Readings:')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={() => applyScenario('frost')} className="rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-[11px] font-bold text-sky-900 hover:bg-sky-50 cursor-pointer">
                  {pick(lang, 'صقيع (-2°م)', 'Frost (-2°C)')}
                </button>
                <button type="button" onClick={() => applyScenario('heatwave')} className="rounded-lg border border-rose-300 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-900 hover:bg-rose-50 cursor-pointer">
                  {pick(lang, 'موجة حر (42°م)', 'Heatwave (42°C)')}
                </button>
                <button type="button" onClick={() => applyScenario('gale')} className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-50 cursor-pointer">
                  {pick(lang, 'عاصفة ومطر (68 كم/س)', 'Gale & Storm')}
                </button>
                <button type="button" onClick={() => applyScenario('humid')} className="rounded-lg border border-teal-300 bg-white px-2.5 py-1 text-[11px] font-bold text-teal-900 hover:bg-teal-50 cursor-pointer">
                  {pick(lang, 'رطوبة 89%', 'High RH 89%')}
                </button>
                <button type="button" onClick={() => applyScenario('ideal')} className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-900 hover:bg-emerald-50 cursor-pointer">
                  {pick(lang, 'طقس معتدل 21°م', 'Ideal 21°C')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              <label className="text-[11px] font-semibold text-slate-700 space-y-1">
                <span>{pick(lang, 'الصغرى ليلاً (°م)', 'Min Temp (°C)')}</span>
                <input
                  type="number"
                  value={weather.tempMin}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setWeather((w) => ({ ...w, tempMin: v, tempCurrent: Math.round((v + w.tempMax) / 2) }));
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700 space-y-1">
                <span>{pick(lang, 'العظمى نهاراً (°م)', 'Max Temp (°C)')}</span>
                <input
                  type="number"
                  value={weather.tempMax}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setWeather((w) => ({ ...w, tempMax: v, tempCurrent: Math.round((w.tempMin + v) / 2) }));
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700 space-y-1">
                <span>{pick(lang, 'الرطوبة (%)', 'Humidity (%)')}</span>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={weather.humidity}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setWeather((w) => ({ ...w, humidity: Math.min(100, Math.max(5, v)) }));
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700 space-y-1">
                <span>{pick(lang, 'هبات الرياح (كم/س)', 'Wind Gust (km/h)')}</span>
                <input
                  type="number"
                  min={0}
                  value={weather.windGust}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setWeather((w) => ({ ...w, windGust: Math.max(0, v), windSpeed: Math.round(v * 0.65) }));
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums"
                />
              </label>
              <label className="text-[11px] font-semibold text-slate-700 space-y-1">
                <span>{pick(lang, 'الأمطار (ملم/يوم)', 'Rain (mm/24h)')}</span>
                <input
                  type="number"
                  min={0}
                  value={weather.rainMm}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setWeather((w) => ({ ...w, rainMm: Math.max(0, v) }));
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs tabular-nums"
                />
              </label>
            </div>
          </div>
        )}

        {/* 4-Column Scientific Weather Telemetry Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>{pick(lang, 'الحرارة الحالية / المدى', 'TEMP · MIN / MAX')}</span>
              <Thermometer className="size-3.5 text-slate-500" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {weather.tempCurrent.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">°C</span>
            </div>
            <div className="mt-1 text-[11px] font-mono tabular-nums text-slate-600">
              {weather.tempMin.toFixed(0)}°C – {weather.tempMax.toFixed(0)}°C · {decodeWmoWeatherLabel(weather.weatherCode, lang)}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>{pick(lang, 'الرطوبة ونقطة الندى', 'HUMIDITY · DEW PT')}</span>
              <Droplets className="size-3.5 text-sky-600" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {Math.round(weather.humidity)}
              </span>
              <span className="text-xs font-mono text-slate-500">% RH</span>
            </div>
            <div className="mt-1 text-[11px] font-mono tabular-nums text-slate-600">
              {pick(lang, 'نقطة الندى', 'Dew Point')}: {dewPoint}°C
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>{pick(lang, 'الرياح والهبات', 'WIND · GUSTS')}</span>
              <Wind className="size-3.5 text-slate-500" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {Math.round(weather.windGust)}
              </span>
              <span className="text-xs font-mono text-slate-500">km/h</span>
            </div>
            <div className="mt-1 text-[11px] font-mono tabular-nums text-slate-600">
              {pick(lang, 'متوسط', 'Avg')}: {Math.round(weather.windSpeed)} km/h
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>{pick(lang, 'الأمطار ومؤشر THI', 'RAIN · LIVESTOCK THI')}</span>
              <CloudRain className="size-3.5 text-sky-600" />
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                {weather.rainMm.toFixed(1)}
              </span>
              <span className="text-xs font-mono text-slate-500">mm</span>
            </div>
            <div className="mt-1 text-[11px] font-mono tabular-nums text-slate-600">
              THI: {thi} {weather.et0Mm !== undefined ? `· ET₀ ${weather.et0Mm.toFixed(1)}mm` : ''}
            </div>
          </div>
        </div>
      </section>

      {/* Active Weather Hazards Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldAlert className={`size-4 shrink-0 ${criticalCount > 0 ? 'text-rose-600' : warningCount > 0 ? 'text-amber-600' : 'text-emerald-600'}`} />
            <span>
              {pick(lang, 'حالة التنبيهات المناخية النشطة', 'Active Climate Hazard Status')}
            </span>
          </h2>
          <div className="text-xs font-semibold text-slate-600">
            {criticalCount > 0
              ? pick(lang, `${criticalCount} تحذير حرج · ${warningCount} تنبيه`, `${criticalCount} Critical · ${warningCount} Warning`)
              : warningCount > 0
              ? pick(lang, `${warningCount} تنبيهات وقائية`, `${warningCount} Advisory Warnings`)
              : pick(lang, 'الوضع مستقر وآمن', 'Nominal / Safe Window')}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {alerts.map((alert) => {
            const boxStyle =
              alert.severity === 'critical'
                ? 'border-rose-200 bg-rose-50/60 text-rose-950'
                : alert.severity === 'warning'
                ? 'border-amber-200 bg-amber-50/60 text-amber-950'
                : 'border-emerald-200 bg-emerald-50/50 text-emerald-950';
            const Icon =
              alert.id === 'frost' || alert.id === 'cold'
                ? Snowflake
                : alert.id === 'heatwave'
                ? Flame
                : alert.id === 'high_wind'
                ? Wind
                : alert.id === 'heavy_rain'
                ? CloudRain
                : alert.severity === 'ok'
                ? CheckCircle2
                : AlertTriangle;

            return (
              <div
                key={alert.id}
                className={`rounded-xl border p-3 flex items-start gap-3 ${boxStyle}`}
              >
                <Icon className="size-4.5 mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{alert.title}</span>
                    <span className="font-mono tabular-nums text-xs font-bold shrink-0">
                      {alert.metricBadge}
                    </span>
                  </div>
                  <p className="text-xs opacity-90 leading-relaxed">{alert.summary}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity Selector + Tailored Advisories */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
            {pick(lang, 'اختر نوع نشاطك الفلاحي للحصول على نصائح مناخية مخصصة', 'Select Your Farm Activity for Climate-Specific Guidance')}
          </h2>
          <p className="text-xs text-slate-500">
            {pick(
              lang,
              'تتكيّف التوصيات الفلاحية والبيطرية تلقائياً مع نوع الإنتاج وحالة الطقس المسجلة أعلاه.',
              'Agronomic, veterinary & engineering recommendations automatically adapt to your activity and current weather.'
            )}
          </p>
        </div>

        {/* Interactive Activity Selector Buttons (10 farm domains) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {activities.map((act) => {
            const isSelected = act.id === prefs.activityId;
            return (
              <button
                key={act.id}
                type="button"
                id={`btn-climate-activity-${act.id}`}
                onClick={() => setPrefs((p) => ({ ...p, activityId: act.id }))}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-start transition cursor-pointer flex flex-col justify-center ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600/20'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="text-xs font-extrabold truncate">{act.shortLabel}</span>
                <span className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                  {act.comfort}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tailored Advice Card */}
        <div
          className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
            advice.riskLevel === 'critical'
              ? 'border-rose-300 bg-rose-50/40'
              : advice.riskLevel === 'warning'
              ? 'border-amber-300 bg-amber-50/40'
              : 'border-emerald-200 bg-emerald-50/30'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-slate-600">
                {activeActivityObj.label} · {advice.comfortRange}
              </div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                {advice.riskLevel === 'critical' ? (
                  <AlertTriangle className="size-5 text-rose-600 shrink-0" />
                ) : advice.riskLevel === 'warning' ? (
                  <Info className="size-5 text-amber-600 shrink-0" />
                ) : (
                  <CheckCircle2 className="size-5 text-emerald-600 shrink-0" />
                )}
                <span>{advice.headline}</span>
              </h3>
            </div>

            {onOpenActivityModule && (
              <button
                type="button"
                onClick={() => onOpenActivityModule(prefs.activityId)}
                className="min-h-[40px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition cursor-pointer whitespace-nowrap shrink-0"
              >
                {pick(lang, 'فتح حاسبة هذا النشاط', 'Open Activity Tool')}
              </button>
            )}
          </div>

          <ul className="space-y-2.5">
            {advice.actions.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                <span className="font-mono tabular-nums text-xs font-bold text-slate-500 mt-0.5 shrink-0">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2.5 border-t border-slate-200/70 text-[11px] font-medium text-slate-600 flex items-start gap-1.5">
            <Info className="size-3.5 text-slate-500 mt-0.5 shrink-0" />
            <span>{advice.criticalThresholdNote}</span>
          </div>
        </div>
      </section>

      {/* 7-Day Forecast & Upcoming Hazard Watch */}
      {dailyForecast.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              {pick(lang, 'توقعات الـ 7 أيام القادمة لاستباق الأخطار', '7-Day Agricultural Outlook & Early Warning')}
            </h2>
            <span className="text-[11px] font-mono text-slate-500">
              {pick(lang, 'انقر على أي يوم لمعاينة نصائحه', 'Tap any day to inspect advice')}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {dailyForecast.map((day) => {
              const dayDate = new Date(`${day.dateIso}T12:00:00`);
              const dayName = dayDate.toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang, {
                weekday: 'short',
              });
              const dateNum = dayDate.toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang, {
                day: '2-digit',
                month: '2-digit',
              });
              const dayHazard =
                day.tempMin <= 4 || day.tempMax >= 38 || day.windGustMax >= 55 || day.rainMm >= 30
                  ? 'critical'
                  : day.tempMin <= 10 || day.tempMax >= 34 || day.windGustMax >= 40 || day.rainMm >= 15
                  ? 'warning'
                  : 'ok';

              return (
                <button
                  key={day.dateIso}
                  type="button"
                  onClick={() => {
                    setIsSimulationMode(true);
                    setWeather((prev) => ({
                      ...prev,
                      tempCurrent: Number(((day.tempMin + day.tempMax) / 2).toFixed(1)),
                      tempMin: day.tempMin,
                      tempMax: day.tempMax,
                      windGust: day.windGustMax,
                      windSpeed: Math.round(day.windGustMax * 0.65),
                      rainMm: day.rainMm,
                      et0Mm: day.et0Mm,
                      weatherCode: day.weatherCode,
                    }));
                  }}
                  className={`rounded-xl border p-2.5 text-start transition cursor-pointer ${
                    dayHazard === 'critical'
                      ? 'border-rose-200 bg-rose-50/50 hover:border-rose-400'
                      : dayHazard === 'warning'
                      ? 'border-amber-200 bg-amber-50/50 hover:border-amber-400'
                      : 'border-slate-200 bg-slate-50/60 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>{dayName}</span>
                    <span className="font-mono text-[10px] text-slate-500 tabular-nums">{dateNum}</span>
                  </div>
                  <div className="mt-1.5 font-mono text-xs font-bold tabular-nums text-slate-800">
                    {day.tempMin.toFixed(0)}° / {day.tempMax.toFixed(0)}°C
                  </div>
                  <div className="mt-1 text-[10px] font-mono tabular-nums text-slate-600 truncate">
                    {day.rainMm > 0 ? `${day.rainMm.toFixed(0)}mm · ` : ''}
                    {Math.round(day.windGustMax)} km/h
                  </div>
                  <div className="mt-1 text-[10px] font-semibold truncate text-slate-600">
                    {dayHazard === 'critical'
                      ? pick(lang, 'خطر حرج', 'Critical')
                      : dayHazard === 'warning'
                      ? pick(lang, 'تنبيه', 'Watch')
                      : pick(lang, 'ملائم', 'Good')}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
