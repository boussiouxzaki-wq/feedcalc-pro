import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ChevronDown,
  ChevronUp,
  Calculator,
  Award,
  Network,
  Sparkles,
  Check,
  HelpCircle,
  Eye,
  Moon,
  ArrowDownCircle,
} from 'lucide-react';
import { EyeComfortMode, Language } from '../types';
import {
  ICON_COURSES,
  CourseProgressMap,
  getCourseCompletionPercent,
} from '../data/coursesData';

interface CoursesAcademyProps {
  lang: Language;
  selectedCourseId: string;
  progress: CourseProgressMap;
  onToggleModule: (iconId: string, moduleId: string) => void;
  onQuizPassed: (iconId: string) => void;
  onOpenCalculatorForIcon: (iconId: string) => void;
  eyeMode?: EyeComfortMode;
  onCycleEyeMode?: () => void;
}

const UI_COPY: Record<
  Language,
  {
    learnAnythingBadge: string;
    minutes: string;
    modulesCount: string;
    prereqs: string;
    knowledgeMap: string;
    knowledgeMapSub: string;
    openLearnAnything: string;
    curriculum: string;
    fieldExercise: string;
    applyInCalc: string;
    markDone: string;
    completed: string;
    quizTitle: string;
    quizSub: string;
    checkQuiz: string;
    quizSuccess: string;
    quizTryAgain: string;
    overallProgress: string;
    certified: string;
  }
> = {
  ar: {
    learnAnythingBadge: 'محتوى مدمج داخل التطبيق',
    minutes: 'دقيقة',
    modulesCount: 'وحدات',
    prereqs: 'المتطلبات الأساسية',
    knowledgeMap: 'خريطة المفاهيم والدروس المترابطة',
    knowledgeMapSub: 'مسار معرفي محمّل بالكامل داخل التطبيق — اضغط على أي محور لفتح درسه مباشرة أدناه',
    openLearnAnything: 'محمّل داخل التطبيق بدون إنترنت ✓',
    curriculum: 'محتوى الكورس التدريبي',
    fieldExercise: 'تطبيق عملي في الحقل',
    applyInCalc: 'الانتقال مباشرة إلى الحاسبة',
    markDone: 'تحديد كمكتمل',
    completed: 'مكتمل',
    quizTitle: 'اختبار الفهم السريع للحصول على شارة الإتمام',
    quizSub: 'أجب بشكل صحيح على الأسئلة الميدانية التالية',
    checkQuiz: 'تحقق من الإجابات',
    quizSuccess: 'ممتاز! أتممت اختبار الكورس بنجاح وحصلت على شارة الإتقان.',
    quizTryAgain: 'راجع الإجابات المظلّلة وأعد المحاولة لاجتياز الاختبار.',
    overallProgress: 'إنجازك في هذا الكورس',
    certified: 'مُتقَن ✓',
  },
  en: {
    learnAnythingBadge: 'Built-In App Course',
    minutes: 'min',
    modulesCount: 'modules',
    prereqs: 'Prerequisites',
    knowledgeMap: 'Connected Knowledge Roadmap',
    knowledgeMapSub: 'Preloaded inside the app — tap any concept card to open its full lesson below',
    openLearnAnything: 'Loaded Offline in App ✓',
    curriculum: 'Course Modules',
    fieldExercise: 'Practical Field Exercise',
    applyInCalc: 'Go Directly to Calculator',
    markDone: 'Mark Complete',
    completed: 'Completed',
    quizTitle: 'Field Mastery Check',
    quizSub: 'Answer both questions to earn the course completion badge',
    checkQuiz: 'Check Answers',
    quizSuccess: 'Awesome! You passed the mastery check for this icon.',
    quizTryAgain: 'Review the explanations below and try again.',
    overallProgress: 'Course Progress',
    certified: 'Certified ✓',
  },
  fr: {
    learnAnythingBadge: 'Cours Intégré',
    minutes: 'min',
    modulesCount: 'modules',
    prereqs: 'Prérequis',
    knowledgeMap: 'Carte des Connaissances',
    knowledgeMapSub: 'Chargé directement dans l’application — appuyez pour ouvrir la leçon ci-dessous',
    openLearnAnything: 'Disponible hors ligne ✓',
    curriculum: 'Programme de formation',
    fieldExercise: 'Exercice pratique',
    applyInCalc: 'Aller au calculateur',
    markDone: 'Marquer terminé',
    completed: 'Terminé',
    quizTitle: 'Quiz de validation',
    quizSub: 'Répondez aux questions pour valider le cours',
    checkQuiz: 'Vérifier les réponses',
    quizSuccess: 'Bravo ! Vous avez validé ce cours.',
    quizTryAgain: 'Vérifiez les explications et réessayez.',
    overallProgress: 'Progression',
    certified: 'Validé ✓',
  },
  es: {
    learnAnythingBadge: 'Curso Integrado',
    minutes: 'min',
    modulesCount: 'módulos',
    prereqs: 'Requisitos previos',
    knowledgeMap: 'Mapa de Conocimiento',
    knowledgeMapSub: 'Cargado en la app — toca cualquier nodo para abrir la lección abajo',
    openLearnAnything: 'Cargado sin conexión ✓',
    curriculum: 'Módulos del curso',
    fieldExercise: 'Ejercicio práctico',
    applyInCalc: 'Ir a la calculadora',
    markDone: 'Marcar completado',
    completed: 'Completado',
    quizTitle: 'Evaluación práctica',
    quizSub: 'Responde las preguntas para completar el curso',
    checkQuiz: 'Comprobar respuestas',
    quizSuccess: '¡Excelente! Has aprobado este curso.',
    quizTryAgain: 'Revisa las explicaciones e inténtalo de nuevo.',
    overallProgress: 'Progreso del curso',
    certified: 'Completado ✓',
  },
  de: {
    learnAnythingBadge: 'Integrierter Kurs',
    minutes: 'Min.',
    modulesCount: 'Module',
    prereqs: 'Grundlagen',
    knowledgeMap: 'Wissensgraph',
    knowledgeMapSub: 'Direkt in der App geladen — tippen Sie auf einen Punkt für die Lektion unten',
    openLearnAnything: 'Offline verfügbar ✓',
    curriculum: 'Kursmodule',
    fieldExercise: 'Praxisübung',
    applyInCalc: 'Direkt zum Rechner',
    markDone: 'Als erledigt markieren',
    completed: 'Erledigt',
    quizTitle: 'Wissenstest',
    quizSub: 'Beantworten Sie die Fragen zum Kursabschluss',
    checkQuiz: 'Antworten prüfen',
    quizSuccess: 'Sehr gut! Kurs erfolgreich abgeschlossen.',
    quizTryAgain: 'Bitte prüfen Sie die Hinweise und versuchen Sie es erneut.',
    overallProgress: 'Fortschritt',
    certified: 'Zertifiziert ✓',
  },
  zh: {
    learnAnythingBadge: '应用内置课程',
    minutes: '分钟',
    modulesCount: '章节',
    prereqs: '前置基础',
    knowledgeMap: '关联知识路线图',
    knowledgeMapSub: '课程已内置于应用中 — 点击任意节点即可直接展开下方对应课程',
    openLearnAnything: '应用内离线可用 ✓',
    curriculum: '课程章节',
    fieldExercise: '实操练习',
    applyInCalc: '直接前往计算器',
    markDone: '标记完成',
    completed: '已完成',
    quizTitle: '随堂测验',
    quizSub: '完成以下测验即可获得完成徽章',
    checkQuiz: '提交答案',
    quizSuccess: '恭喜！您已通过本课程测验。',
    quizTryAgain: '请查看解析后重新作答。',
    overallProgress: '学习进度',
    certified: '已认证 ✓',
  },
};

export const CoursesAcademy: React.FC<CoursesAcademyProps> = ({
  lang,
  selectedCourseId,
  progress,
  onToggleModule,
  onQuizPassed,
  onOpenCalculatorForIcon,
  eyeMode = 'off',
  onCycleEyeMode,
}) => {
  const isAr = lang === 'ar';
  const copy = UI_COPY[lang] || UI_COPY.en;

  const activeCourse = useMemo(
    () => ICON_COURSES.find((c) => c.iconId === selectedCourseId) || null,
    [selectedCourseId]
  );

  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    () => activeCourse?.modules[0]?.id || null
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const moduleRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setExpandedModuleId(activeCourse?.modules[0]?.id || null);
  }, [activeCourse?.iconId]);

  if (!activeCourse) {
    return null;
  }

  const pct = getCourseCompletionPercent(activeCourse, progress);
  const completedIds = progress[activeCourse.iconId]?.completedModuleIds || [];
  const quizPassed = Boolean(progress[activeCourse.iconId]?.quizPassed);
  const allAnswered = activeCourse.quiz.every((_, i) => typeof quizAnswers[i] === 'number');
  const quizAllCorrect =
    quizSubmitted && activeCourse.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);

  const handleJumpToModule = (modId: string) => {
    setExpandedModuleId(modId);
    setTimeout(() => {
      moduleRefs.current[modId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const allCorrect = activeCourse.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);
    if (allCorrect) {
      onQuizPassed(activeCourse.iconId);
    }
  };

  return (
    <div className="space-y-4">
      {/* Embedded Course Header */}
      <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-emerald-50/60 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-violet-600 text-white px-2.5 py-0.5 text-[10px] font-bold">
              <Sparkles className="size-2.5" />
              <span>{copy.learnAnythingBadge}</span>
            </span>
            <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
              {isAr ? activeCourse.levelAr : activeCourse.levelEn}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
              <Clock className="size-2.5 text-violet-600" />
              <span>
                {activeCourse.durationMinutes} {copy.minutes}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onCycleEyeMode && (
              <button
                type="button"
                onClick={onCycleEyeMode}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  eyeMode === 'warm'
                    ? 'border-amber-400 bg-amber-100 text-amber-950'
                    : eyeMode === 'night'
                    ? 'border-indigo-400 bg-indigo-900 text-indigo-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {eyeMode === 'night' ? (
                  <Moon className="size-3.5 text-amber-300" />
                ) : (
                  <Eye className={`size-3.5 ${eyeMode === 'warm' ? 'text-amber-700' : 'text-emerald-600'}`} />
                )}
                <span>
                  {isAr
                    ? eyeMode === 'warm'
                      ? 'حماية العين: دافئ'
                      : eyeMode === 'night'
                      ? 'حماية العين: ليلي'
                      : 'وضع حماية العينين'
                    : eyeMode === 'warm'
                    ? 'Warm Eye Filter'
                    : eyeMode === 'night'
                    ? 'Night Reading'
                    : 'Eye Comfort'}
                </span>
              </button>
            )}

            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-800">
              <CheckCircle2 className="size-3.5 text-emerald-600" />
              <span>{copy.openLearnAnything}</span>
            </span>
          </div>
        </div>

        {/* Course Title & Direct Apply Action */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="size-13 rounded-2xl bg-white border border-violet-200 shadow-xs flex items-center justify-center text-3xl shrink-0">
              {activeCourse.emoji}
            </div>
            <div className="space-y-1">
              <h2 className="text-base sm:text-xl font-black text-slate-900">
                {isAr ? activeCourse.titleAr : activeCourse.titleEn}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isAr ? activeCourse.summaryAr : activeCourse.summaryEn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenCalculatorForIcon(activeCourse.iconId)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 text-xs shadow-xs transition cursor-pointer shrink-0"
          >
            <Calculator className="size-4" />
            <span>{copy.applyInCalc}</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="pt-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-700">{copy.overallProgress}</span>
            <span className={pct === 100 ? 'text-emerald-700 font-black' : 'text-violet-700'}>
              {pct}% {pct === 100 ? `— ${copy.certified}` : ''}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Learn Anything Knowledge Map */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Network className="size-4 text-violet-600" />
            <span>{copy.knowledgeMap}</span>
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">{copy.knowledgeMapSub}</p>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
          <div className="text-[11px] font-extrabold text-slate-700 mb-1.5">{copy.prereqs}:</div>
          <div className="flex flex-wrap gap-2">
            {(isAr ? activeCourse.prerequisitesAr : activeCourse.prerequisitesEn).map((p, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
              >
                <Check className="size-3 text-emerald-600" />
                <span>{p}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {activeCourse.conceptNodes.map((node, idx) => {
            const targetMod = activeCourse.modules[idx] || activeCourse.modules[0];
            const isNodeActive = Boolean(targetMod && expandedModuleId === targetMod.id);
            const isNodeDone = Boolean(targetMod && completedIds.includes(targetMod.id));

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => targetMod && handleJumpToModule(targetMod.id)}
                className={`group rounded-xl border p-3 text-start transition flex flex-col justify-between gap-2 cursor-pointer ${
                  isNodeActive
                    ? 'border-violet-500 bg-violet-100/70 ring-2 ring-violet-400/25 shadow-2xs'
                    : isNodeDone
                    ? 'border-emerald-300 bg-emerald-50/50 hover:border-emerald-400'
                    : 'border-violet-200/80 bg-violet-50/40 hover:bg-violet-50 hover:border-violet-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`inline-flex items-center justify-center size-5 rounded-full text-white text-[10px] font-black ${
                      isNodeDone ? 'bg-emerald-600' : 'bg-violet-600'
                    }`}
                  >
                    {isNodeDone ? <Check className="size-3" /> : idx + 1}
                  </span>
                  <span className="rounded-md bg-white border border-violet-200 px-1.5 py-0.5 text-[10px] font-bold text-violet-800">
                    {isAr ? node.tagAr : node.tagEn}
                  </span>
                </div>
                <div className="text-xs font-extrabold text-slate-900 group-hover:text-violet-900">
                  {isAr ? node.labelAr : node.labelEn}
                </div>
                <div className="text-[10px] text-violet-700 font-bold flex items-center gap-1">
                  <ArrowDownCircle className="size-3 shrink-0" />
                  <span>
                    {isAr
                      ? `افتح الدرس ${idx + 1} أدناه`
                      : `Open Lesson ${idx + 1} below`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Progressive Modules */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="size-4 text-emerald-600" />
          <span>
            {copy.curriculum} ({activeCourse.modules.length} {copy.modulesCount})
          </span>
        </h3>

        <div className="space-y-2.5">
          {activeCourse.modules.map((mod, idx) => {
            const isDone = completedIds.includes(mod.id);
            const isExpanded = expandedModuleId === mod.id;

            return (
              <div
                key={mod.id}
                ref={(el) => {
                  moduleRefs.current[mod.id] = el;
                }}
                className={`scroll-mt-20 rounded-xl border transition ${
                  isDone ? 'border-emerald-300 bg-emerald-50/25' : 'border-slate-200 bg-slate-50/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                  className="w-full p-3.5 flex items-center justify-between gap-3 text-start cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`size-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {isDone ? <Check className="size-4" /> : idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                        {isAr ? mod.titleAr : mod.titleEn}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {isAr ? mod.objectiveAr : mod.objectiveEn}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                      {mod.durationMin} {copy.minutes}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="size-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="size-4 text-slate-500" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-200/70 space-y-3 bg-white rounded-b-xl">
                    <ul className="space-y-2 pt-2">
                      {(isAr ? mod.keyPointsAr : mod.keyPointsEn).map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <span className="mt-1.5 size-1.5 rounded-full bg-emerald-600 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3 space-y-2">
                      <div className="text-[11px] font-extrabold text-amber-900 flex items-center gap-1.5">
                        <Sparkles className="size-3.5 text-amber-600" />
                        <span>{copy.fieldExercise}:</span>
                      </div>
                      <p className="text-xs text-amber-950/90 leading-relaxed">
                        {isAr ? mod.exerciseAr : mod.exerciseEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onToggleModule(activeCourse.iconId, mod.id)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                          isDone
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'border border-emerald-600 text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="size-4" />
                        ) : (
                          <Circle className="size-4" />
                        )}
                        <span>{isDone ? copy.completed : copy.markDone}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenCalculatorForIcon(activeCourse.iconId)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 cursor-pointer transition"
                      >
                        <Calculator className="size-3.5 text-emerald-600" />
                        <span>{copy.applyInCalc}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Field Mastery Quiz */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <HelpCircle className="size-4 text-violet-600" />
              <span>{copy.quizTitle}</span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{copy.quizSub}</p>
          </div>
          {quizPassed && (
            <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 text-white px-2.5 py-1 text-[11px] font-black">
              <Award className="size-3.5" />
              <span>{copy.certified}</span>
            </span>
          )}
        </div>

        <div className="space-y-4">
          {activeCourse.quiz.map((q, qIdx) => {
            const selected = quizAnswers[qIdx];
            const options = isAr ? q.optionsAr : q.optionsEn;
            return (
              <div key={qIdx} className="rounded-xl bg-slate-50/70 border border-slate-200 p-3.5 space-y-2.5">
                <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                  {qIdx + 1}. {isAr ? q.questionAr : q.questionEn}
                </div>
                <div className="space-y-1.5">
                  {options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isRight = oIdx === q.correctIndex;
                    let optionStyle =
                      'border-slate-200 bg-white text-slate-700 hover:border-violet-400';
                    if (quizSubmitted) {
                      if (isRight) {
                        optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                      } else if (isPicked) {
                        optionStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                      }
                    } else if (isPicked) {
                      optionStyle = 'border-violet-600 bg-violet-50 text-violet-900 font-bold';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          setQuizSubmitted(false);
                          setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                        }}
                        className={`w-full text-start rounded-xl border px-3 py-2 text-xs transition cursor-pointer flex items-center justify-between gap-2 ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && isRight && <Check className="size-4 text-emerald-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="text-[11px] text-slate-600 bg-white border border-slate-200 rounded-lg p-2.5 leading-relaxed">
                    {isAr ? q.explanationAr : q.explanationEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmitQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 text-white font-extrabold px-4 py-2.5 text-xs shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
          >
            <Award className="size-4" />
            <span>{copy.checkQuiz}</span>
          </button>

          {quizSubmitted && (
            <span
              className={`text-xs font-bold ${
                quizAllCorrect ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {quizAllCorrect ? copy.quizSuccess : copy.quizTryAgain}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
