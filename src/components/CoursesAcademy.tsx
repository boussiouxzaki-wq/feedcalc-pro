import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  Calculator,
  Award,
  Network,
  Sparkles,
  Check,
  X,
  HelpCircle,
} from 'lucide-react';
import { Language } from '../types';
import {
  ICON_COURSES,
  IconCourse,
  CourseProgressMap,
  getLearnAnythingUrl,
  getCourseCompletionPercent,
} from '../data/coursesData';

interface CoursesAcademyProps {
  lang: Language;
  selectedCourseId?: string | null;
  onSelectCourse?: (iconId: string | null) => void;
  progress: CourseProgressMap;
  onToggleModule: (iconId: string, moduleId: string) => void;
  onQuizPassed: (iconId: string) => void;
  onOpenCalculatorForIcon: (iconId: string) => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

const UI_COPY: Record<
  Language,
  {
    academyTitle: string;
    academySub: string;
    learnAnythingBadge: string;
    searchPlaceholder: string;
    all: string;
    land: string;
    aquatic: string;
    crops: string;
    specialty: string;
    solar: string;
    minutes: string;
    modulesCount: string;
    openCourse: string;
    backToAll: string;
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
    academyTitle: 'أكاديمية FeedCalc التدريبية',
    academySub: 'كورس تطبيقي متكامل لكل أيقونة مبني وفق خرائط المعرفة في منصة Learn Anything',
    learnAnythingBadge: 'منهجية Learn Anything',
    searchPlaceholder: 'ابحث عن كورس (دجاج، بلطي، أزولا، نحل، طاقة شمسية...)',
    all: 'الكل (24)',
    land: 'المواشي والدواجن',
    aquatic: 'الأسماك والبحر',
    crops: 'الفطر والمحاصيل',
    specialty: 'النحل والحشرات',
    solar: 'الطاقة الشمسية',
    minutes: 'دقيقة',
    modulesCount: 'وحدات',
    openCourse: 'ابدأ الكورس',
    backToAll: 'كل الكورسات',
    prereqs: 'المتطلبات الأساسية',
    knowledgeMap: 'خريطة المفاهيم المترابطة (Learn Anything)',
    knowledgeMapSub: 'مسار معرفي متسلسل — اضغط على أي عقدة لاستكشاف المرجع العلمي في Learn Anything',
    openLearnAnything: 'فتح خريطة الموضوع في Learn Anything',
    curriculum: 'محتوى الكورس التدريبي',
    fieldExercise: 'تطبيق عملي في الحقل',
    applyInCalc: 'طبّق الآن على الحاسبة',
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
    academyTitle: 'FeedCalc Training Academy',
    academySub: 'Hands-on training courses for every icon structured on Learn Anything knowledge graphs',
    learnAnythingBadge: 'Learn Anything Roadmap',
    searchPlaceholder: 'Search courses (Broiler, Tilapia, Azolla, Bees, Solar...)',
    all: 'All (24)',
    land: 'Livestock & Poultry',
    aquatic: 'Aquaculture',
    crops: 'Mushrooms & Crops',
    specialty: 'Specialty & Insects',
    solar: 'Solar Pumping',
    minutes: 'min',
    modulesCount: 'modules',
    openCourse: 'Open Course',
    backToAll: 'All Courses',
    prereqs: 'Prerequisites',
    knowledgeMap: 'Connected Knowledge Graph (Learn Anything)',
    knowledgeMapSub: 'Tap any concept node to explore deep references on Learn Anything',
    openLearnAnything: 'Explore topic on Learn Anything',
    curriculum: 'Course Modules',
    fieldExercise: 'Practical Field Exercise',
    applyInCalc: 'Apply in Calculator',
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
    academyTitle: 'Académie de Formation FeedCalc',
    academySub: 'Cours pratiques pour chaque icône inspirés des cartes Learn Anything',
    learnAnythingBadge: 'Méthode Learn Anything',
    searchPlaceholder: 'Rechercher un cours...',
    all: 'Tous (24)',
    land: 'Élevage',
    aquatic: 'Aquaculture',
    crops: 'Cultures & Champignons',
    specialty: 'Apiculture & Spécialités',
    solar: 'Pompage Solaire',
    minutes: 'min',
    modulesCount: 'modules',
    openCourse: 'Ouvrir le cours',
    backToAll: 'Tous les cours',
    prereqs: 'Prérequis',
    knowledgeMap: 'Carte des Connaissances (Learn Anything)',
    knowledgeMapSub: 'Appuyez sur un nœud pour explorer le sujet sur Learn Anything',
    openLearnAnything: 'Ouvrir sur Learn Anything',
    curriculum: 'Programme de formation',
    fieldExercise: 'Exercice pratique',
    applyInCalc: 'Appliquer dans le calculateur',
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
    academyTitle: 'Academia de Formación FeedCalc',
    academySub: 'Cursos prácticos por icono basados en mapas de conocimiento Learn Anything',
    learnAnythingBadge: 'Ruta Learn Anything',
    searchPlaceholder: 'Buscar curso...',
    all: 'Todos (24)',
    land: 'Ganadería y Aves',
    aquatic: 'Acuicultura',
    crops: 'Cultivos y Hongos',
    specialty: 'Especiales',
    solar: 'Bombeo Solar',
    minutes: 'min',
    modulesCount: 'módulos',
    openCourse: 'Abrir curso',
    backToAll: 'Todos los cursos',
    prereqs: 'Requisitos previos',
    knowledgeMap: 'Mapa de Conocimiento (Learn Anything)',
    knowledgeMapSub: 'Toca un nodo para explorar recursos en Learn Anything',
    openLearnAnything: 'Explorar en Learn Anything',
    curriculum: 'Módulos del curso',
    fieldExercise: 'Ejercicio práctico',
    applyInCalc: 'Abrir calculadora',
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
    academyTitle: 'FeedCalc Trainingsakademie',
    academySub: 'Praxiskurse für jedes Symbol nach dem Learn-Anything-Konzept',
    learnAnythingBadge: 'Learn Anything Pfad',
    searchPlaceholder: 'Kurs suchen...',
    all: 'Alle (24)',
    land: 'Nutztierhaltung',
    aquatic: 'Aquakultur',
    crops: 'Pilze & Futteranbau',
    specialty: 'Spezialkulturen',
    solar: 'Solarpumpen',
    minutes: 'Min.',
    modulesCount: 'Module',
    openCourse: 'Kurs öffnen',
    backToAll: 'Alle Kurse',
    prereqs: 'Grundlagen',
    knowledgeMap: 'Wissensgraph (Learn Anything)',
    knowledgeMapSub: 'Tippen Sie auf einen Knoten für Learn-Anything-Themen',
    openLearnAnything: 'Auf Learn Anything öffnen',
    curriculum: 'Kursmodule',
    fieldExercise: 'Praxisübung',
    applyInCalc: 'Im Rechner anwenden',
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
    academyTitle: 'FeedCalc 实战培训学院',
    academySub: '基于 Learn Anything 知识图谱架构的各板块专属实战课程',
    learnAnythingBadge: 'Learn Anything 路线图',
    searchPlaceholder: '搜索课程...',
    all: '全部 (24)',
    land: '畜禽养殖',
    aquatic: '水产养殖',
    crops: '食用菌与牧草',
    specialty: '特种养殖',
    solar: '太阳能水泵',
    minutes: '分钟',
    modulesCount: '章节',
    openCourse: '开始学习',
    backToAll: '返回全部课程',
    prereqs: '前置基础',
    knowledgeMap: '关联知识图谱 (Learn Anything)',
    knowledgeMapSub: '点击节点即可在 Learn Anything 探索延伸学习资源',
    openLearnAnything: '前往 Learn Anything 查看主题',
    curriculum: '课程章节',
    fieldExercise: '实操练习',
    applyInCalc: '前往计算器实操',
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
  onSelectCourse,
  progress,
  onToggleModule,
  onQuizPassed,
  onOpenCalculatorForIcon,
  isModal = false,
  onCloseModal,
}) => {
  const isAr = lang === 'ar';
  const copy = UI_COPY[lang] || UI_COPY.en;

  const [categoryFilter, setCategoryFilter] = useState<'all' | IconCourse['category']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeCourse = useMemo(
    () => (selectedCourseId ? ICON_COURSES.find((c) => c.iconId === selectedCourseId) || null : null),
    [selectedCourseId]
  );

  const filteredCourses = useMemo(() => {
    return ICON_COURSES.filter((c) => {
      const catMatch = categoryFilter === 'all' || c.category === categoryFilter;
      if (!catMatch) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        c.titleAr.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        c.summaryAr.toLowerCase().includes(q) ||
        c.summaryEn.toLowerCase().includes(q) ||
        c.iconId.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchQuery]);

  const totalCompletedCourses = useMemo(
    () => ICON_COURSES.filter((c) => getCourseCompletionPercent(c, progress) === 100).length,
    [progress]
  );

  const handleOpenCourse = (iconId: string) => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    const target = ICON_COURSES.find((c) => c.iconId === iconId);
    setExpandedModuleId(target?.modules[0]?.id || null);
    onSelectCourse?.(iconId);
  };

  const handleSubmitQuiz = (course: IconCourse) => {
    setQuizSubmitted(true);
    const allCorrect = course.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);
    if (allCorrect) {
      onQuizPassed(course.iconId);
    }
  };

  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  // -------------------- SINGLE COURSE READER VIEW --------------------
  if (activeCourse) {
    const pct = getCourseCompletionPercent(activeCourse, progress);
    const completedIds = progress[activeCourse.iconId]?.completedModuleIds || [];
    const quizPassed = Boolean(progress[activeCourse.iconId]?.quizPassed);
    const allAnswered = activeCourse.quiz.every((_, i) => typeof quizAnswers[i] === 'number');
    const quizAllCorrect =
      quizSubmitted && activeCourse.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);

    return (
      <div className="space-y-4">
        {/* Top Breadcrumb / Modal Header */}
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {onSelectCourse ? (
              <button
                type="button"
                onClick={() => onSelectCourse(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <BackArrow className="size-3.5 text-emerald-600" />
                <span>{copy.backToAll}</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <a
                href={getLearnAnythingUrl(activeCourse.learnAnythingSlug)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 transition"
              >
                <Network className="size-3.5 text-emerald-600" />
                <span>{copy.openLearnAnything}</span>
                <ExternalLink className="size-3" />
              </a>

              {isModal && onCloseModal && (
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="p-1.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-800 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>

          {/* Course Title & Progress */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="size-13 rounded-2xl bg-white border border-emerald-200 shadow-xs flex items-center justify-center text-3xl shrink-0">
                {activeCourse.emoji}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 text-white px-2 py-0.5 text-[10px] font-bold">
                    <Sparkles className="size-2.5" />
                    <span>{copy.learnAnythingBadge}</span>
                  </span>
                  <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                    {isAr ? activeCourse.levelAr : activeCourse.levelEn}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    <Clock className="size-2.5 text-emerald-600" />
                    <span>
                      {activeCourse.durationMinutes} {copy.minutes}
                    </span>
                  </span>
                </div>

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
              <span className={pct === 100 ? 'text-emerald-700 font-black' : 'text-slate-600'}>
                {pct}% {pct === 100 ? `— ${copy.certified}` : ''}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Learn Anything Knowledge Map */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Network className="size-4 text-emerald-600" />
                <span>{copy.knowledgeMap}</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{copy.knowledgeMapSub}</p>
            </div>
          </div>

          {/* Prerequisites */}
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

          {/* Interactive Connected Topic Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activeCourse.conceptNodes.map((node, idx) => (
              <a
                key={node.id}
                href={getLearnAnythingUrl(node.learnAnythingTopic)}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-50 hover:border-emerald-400 p-3 transition flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center size-5 rounded-full bg-emerald-600 text-white text-[10px] font-black">
                    {idx + 1}
                  </span>
                  <span className="rounded-md bg-white border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    {isAr ? node.tagAr : node.tagEn}
                  </span>
                </div>
                <div className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-800">
                  {isAr ? node.labelAr : node.labelEn}
                </div>
                <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                  <span>learn-anything.xyz/{node.learnAnythingTopic}</span>
                  <ExternalLink className="size-2.5" />
                </div>
              </a>
            ))}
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
              const isExpanded = expandedModuleId === mod.id || (expandedModuleId === null && idx === 0);

              return (
                <div
                  key={mod.id}
                  className={`rounded-xl border transition ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-50/25'
                      : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedModuleId(isExpanded ? '' : mod.id)}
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

                      {/* Field Exercise Box */}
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
                <HelpCircle className="size-4 text-emerald-600" />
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
                        'border-slate-200 bg-white text-slate-700 hover:border-emerald-400';
                      if (quizSubmitted) {
                        if (isRight) {
                          optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        } else if (isPicked) {
                          optionStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        }
                      } else if (isPicked) {
                        optionStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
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
              onClick={() => handleSubmitQuiz(activeCourse)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold px-4 py-2.5 text-xs shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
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
  }

  // -------------------- ALL 24 COURSES CATALOG GRID --------------------
  return (
    <div className="space-y-5">
      {/* Academy Header */}
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-teal-50/70 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="size-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <GraduationCap className="size-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">{copy.academyTitle}</h2>
                <a
                  href="https://learn-anything.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800 hover:bg-emerald-200 transition"
                >
                  <Network className="size-3" />
                  <span>{copy.learnAnythingBadge}</span>
                  <ExternalLink className="size-2.5" />
                </a>
              </div>
              <p className="text-xs text-slate-600 mt-1">{copy.academySub}</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-emerald-200 px-3.5 py-2 text-center shrink-0">
            <div className="text-lg font-black text-emerald-700 tabular-nums">
              {totalCompletedCourses} / {ICON_COURSES.length}
            </div>
            <div className="text-[10px] font-bold text-slate-500">{copy.certified}</div>
          </div>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white ps-9 pe-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 text-[11px] font-bold">
            {(
              [
                ['all', copy.all],
                ['land', copy.land],
                ['aquatic', copy.aquatic],
                ['crops', copy.crops],
                ['specialty', copy.specialty],
                ['solar', copy.solar],
              ] as const
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg px-2.5 py-1.5 transition cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-white text-emerald-800 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCourses.map((course) => {
          const pct = getCourseCompletionPercent(course, progress);
          return (
            <div
              key={course.iconId}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-emerald-400 transition flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="size-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-2xl shrink-0">
                    {course.emoji}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {course.modules.length} {copy.modulesCount}
                    </span>
                    {pct === 100 && (
                      <span className="rounded-md bg-emerald-600 text-white px-2 py-0.5 text-[10px] font-black">
                        {copy.certified}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 line-clamp-2">
                    {isAr ? course.titleAr : course.titleEn}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {isAr ? course.summaryAr : course.summaryEn}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3 text-emerald-600" />
                    {course.durationMinutes} {copy.minutes}
                  </span>
                  <span className={pct > 0 ? 'text-emerald-700 font-bold' : ''}>{pct}%</span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenCourse(course.iconId)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-2 text-xs transition cursor-pointer"
                >
                  <GraduationCap className="size-4" />
                  <span>{copy.openCourse}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
