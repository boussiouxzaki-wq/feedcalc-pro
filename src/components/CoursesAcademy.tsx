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
  Gauge,
  ClipboardCheck,
  Stethoscope,
  TrendingUp,
  BookMarked,
  AlertTriangle,
  RotateCcw,
  Wrench,
  ArrowRight,
  ArrowLeft,
  Lock,
  Unlock,
  KeyRound,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { EyeComfortMode, Language } from '../types';
import {
  ICON_COURSES,
  CourseProgressMap,
  getCourseCompletionPercent,
  getCourseProjectBlueprint,
} from '../data/coursesData';
import {
  REFERENCES_ACCESS_EVENT,
  ReferencesAccessInfo,
  getReferencesAccessInfo,
  getReferencesPermissionLinks,
  lockReferences,
  unlockReferencesWithCode,
} from '../utils/referencesAccess';
import { AmmoniaRiskCalculator } from './AmmoniaRiskCalculator';
import { SeaCageCalculator } from './SeaCageCalculator';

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

type AcademyTab = 'curriculum' | 'benchmarks' | 'setup' | 'diagnostics' | 'quiz';

const CHECKLIST_STORAGE_KEY = 'agri_course_setup_checklists_v1';

type CopyShape = {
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
  retakeQuiz: string;
  quizSuccess: string;
  quizTryAgain: string;
  overallProgress: string;
  certified: string;
  tabs: Record<AcademyTab, string>;
  benchmarksTitle: string;
  benchmarksSub: string;
  optimalLabel: string;
  criticalLabel: string;
  referencesTitle: string;
  referencesSub: string;
  economicsTitle: string;
  cycleLabel: string;
  costDriverLabel: string;
  yieldTargetLabel: string;
  marginTipLabel: string;
  checklistTitle: string;
  checklistSub: string;
  checklistProgress: string;
  resetChecklist: string;
  diagnosticsTitle: string;
  diagnosticsSub: string;
  symptomLabel: string;
  causeLabel: string;
  actionLabel: string;
  nextLesson: string;
  scoreLabel: string;
};

const UI_COPY: Record<Language, CopyShape> = {
  ar: {
    learnAnythingBadge: 'مسار علمي وميداني متكامل',
    minutes: 'دقيقة',
    modulesCount: 'محاور',
    prereqs: 'المتطلبات الأساسية والتجهيز المسبق',
    knowledgeMap: 'خريطة المفاهيم والدروس المترابطة',
    knowledgeMapSub: 'مسار معرفي محمّل بالكامل داخل التطبيق — اضغط على أي محور لفتح درسه مباشرة أدناه',
    openLearnAnything: 'محمّل داخل التطبيق بدون إنترنت ✓',
    curriculum: 'المنهج العملي والتطبيقي',
    fieldExercise: 'تطبيق عملي في الحقل والحاسبة',
    applyInCalc: 'الانتقال مباشرة إلى الحاسبة',
    markDone: 'تحديد كمكتمل',
    completed: 'مكتمل ✓',
    quizTitle: 'اختبار الكفاءة الميدانية للحصول على شارة الإتقان',
    quizSub: 'أجب بشكل صحيح على جميع الأسئلة التقنية والعلمية التالية',
    checkQuiz: 'تحقق من الإجابات',
    retakeQuiz: 'إعادة المحاولة',
    quizSuccess: 'ممتاز! اجتزت التقييم العلمي بالكامل وحصلت على شارة الإتقان.',
    quizTryAgain: 'راجع الشرح العلمي أسفل الأسئلة المظللة وأعد المحاولة.',
    overallProgress: 'إنجازك في هذا المشروع',
    certified: 'مُتقَن ✓',
    tabs: {
      curriculum: 'المنهج الكامل',
      benchmarks: 'المعايير العلمية',
      setup: 'تجهيز المشروع والجدوى',
      diagnostics: 'الأمراض والأعطال',
      quiz: 'اختبار الشهادة',
    },
    benchmarksTitle: 'الحدود القياسية والمؤشرات الهندسية والحيوية',
    benchmarksSub: 'أرقام مرجعية دقيقة لمراقبة جودة التشغيل والوقاية من الخسائر الحرجة',
    optimalLabel: 'النطاق المثالي',
    criticalLabel: 'حد الخطر الحرج',
    referencesTitle: 'المصادر والمراجع العلمية المعتمدة',
    referencesSub: 'المرجعية المؤسسية والبحثية التي استند إليها التصميم العلمي لهذا المسار',
    economicsTitle: 'ملف الجدوى الاقتصادية ومؤشرات العائد',
    cycleLabel: 'مدة الدورة التشغيلية',
    costDriverLabel: 'المحرك الأكبر للتكلفة',
    yieldTargetLabel: 'هدف العائد والإنتاجية',
    marginTipLabel: 'مفتاح تعظيم هامش الربح',
    checklistTitle: 'قائمة التجهيز والتنفيذ الميداني (4 مراحل)',
    checklistSub: 'تحقق من جاهزية مشروعك خطوة بخطوة — يُحفظ تقدمك تلقائياً على جهازك',
    checklistProgress: 'جاهزية التنفيذ',
    resetChecklist: 'إعادة ضبط القائمة',
    diagnosticsTitle: 'مصفوفة التشخيص المبكر وحل الأعطال الميدانية',
    diagnosticsSub: 'دليل التدخل السريع لربط الأعراض الظاهرة بالسبب الجذري والإجراء الفوري',
    symptomLabel: 'العَرَض أو الخلل المرصود',
    causeLabel: 'السبب العلمي الجذري',
    actionLabel: 'التدخل الفوري المطلوب',
    nextLesson: 'المحور التالي',
    scoreLabel: 'النتيجة',
  },
  en: {
    learnAnythingBadge: 'Complete Project Masterclass',
    minutes: 'min',
    modulesCount: 'modules',
    prereqs: 'Prerequisites & Pre-Launch Readiness',
    knowledgeMap: 'Connected Knowledge Roadmap',
    knowledgeMapSub: 'Preloaded offline — tap any concept card to open its full lesson directly below',
    openLearnAnything: 'Loaded Offline in App ✓',
    curriculum: 'Technical & Field Curriculum',
    fieldExercise: 'Practical Field & Calculator Exercise',
    applyInCalc: 'Open Project Calculator',
    markDone: 'Mark Complete',
    completed: 'Completed ✓',
    quizTitle: 'Mastery Certification Exam',
    quizSub: 'Answer all technical & scientific questions correctly to earn certification',
    checkQuiz: 'Submit Exam',
    retakeQuiz: 'Retake Exam',
    quizSuccess: 'Excellent! You passed every assessment question and earned project mastery.',
    quizTryAgain: 'Review the scientific explanations highlighted below and try again.',
    overallProgress: 'Masterclass Progress',
    certified: 'Certified ✓',
    tabs: {
      curriculum: 'Full Curriculum',
      benchmarks: 'Scientific Benchmarks',
      setup: 'Project Setup & ROI',
      diagnostics: 'Diagnostics & Risk',
      quiz: 'Mastery Exam',
    },
    benchmarksTitle: 'Quantitative Scientific & Engineering Benchmarks',
    benchmarksSub: 'Target operating windows and hard failure thresholds for quality control',
    optimalLabel: 'Optimal Target',
    criticalLabel: 'Critical Risk Limit',
    referencesTitle: 'Authoritative Institutional References',
    referencesSub: 'Research frameworks, handbooks, and regulatory standards behind this curriculum',
    economicsTitle: 'Unit Economics & Financial Feasibility Profile',
    cycleLabel: 'Production Cycle',
    costDriverLabel: 'Primary Cost Driver',
    yieldTargetLabel: 'Realistic Yield Target',
    marginTipLabel: 'Margin Optimization Lever',
    checklistTitle: '4-Phase Launch & Operations Checklist',
    checklistSub: 'Track site setup, formulation, daily SOPs & offtake readiness — auto-saved locally',
    checklistProgress: 'Setup Readiness',
    resetChecklist: 'Reset Checklist',
    diagnosticsTitle: 'Troubleshooting & Clinical Risk Matrix',
    diagnosticsSub: 'Rapid triage linking observed field symptoms to root cause and immediate action',
    symptomLabel: 'Observed Symptom / Fault',
    causeLabel: 'Root Technical Cause',
    actionLabel: 'Immediate Corrective Action',
    nextLesson: 'Next Module',
    scoreLabel: 'Score',
  },
  fr: {
    learnAnythingBadge: 'Parcours Projet Complet',
    minutes: 'min',
    modulesCount: 'modules',
    prereqs: 'Prérequis & Préparation',
    knowledgeMap: 'Carte des Connaissances',
    knowledgeMapSub: 'Chargé hors ligne — touchez une étape pour ouvrir la leçon correspondante',
    openLearnAnything: 'Disponible hors ligne ✓',
    curriculum: 'Programme Technique Complet',
    fieldExercise: 'Exercice Pratique Terrain',
    applyInCalc: 'Ouvrir le Calculateur',
    markDone: 'Marquer terminé',
    completed: 'Terminé ✓',
    quizTitle: 'Examen de Certification',
    quizSub: 'Répondez correctement à toutes les questions techniques pour valider',
    checkQuiz: 'Valider les réponses',
    retakeQuiz: 'Recommencer',
    quizSuccess: 'Bravo ! Vous avez validé l’examen scientifique du projet.',
    quizTryAgain: 'Consultez les explications ci-dessous et réessayez.',
    overallProgress: 'Progression',
    certified: 'Validé ✓',
    tabs: {
      curriculum: 'Programme Complet',
      benchmarks: 'Normes Scientifiques',
      setup: 'Installation & Rentabilité',
      diagnostics: 'Diagnostics & Risques',
      quiz: 'Examen Final',
    },
    benchmarksTitle: 'Seuils Scientifiques et Techniques Quantitatifs',
    benchmarksSub: 'Plages optimales d’exploitation et limites critiques à ne pas dépasser',
    optimalLabel: 'Cible Optimale',
    criticalLabel: 'Seuil Critique',
    referencesTitle: 'Références Institutionnelles',
    referencesSub: 'Manuels techniques et normes de référence du projet',
    economicsTitle: 'Profil Économique et Rentabilité Unitaire',
    cycleLabel: 'Cycle de Production',
    costDriverLabel: 'Poste de Coût Principal',
    yieldTargetLabel: 'Objectif de Rendement',
    marginTipLabel: 'Levier de Marge',
    checklistTitle: 'Check-list Opérationnelle en 4 Phases',
    checklistSub: 'Suivez l’avancement de votre installation — sauvegardé localement',
    checklistProgress: 'Préparation',
    resetChecklist: 'Réinitialiser',
    diagnosticsTitle: 'Matrice de Diagnostic et Dépannage',
    diagnosticsSub: 'Identification rapide des symptômes, causes profondes et actions correctives',
    symptomLabel: 'Symptôme / Anomalie',
    causeLabel: 'Cause Racine',
    actionLabel: 'Action Immédiate',
    nextLesson: 'Module Suivant',
    scoreLabel: 'Score',
  },
  es: {
    learnAnythingBadge: 'Máster Completo de Proyecto',
    minutes: 'min',
    modulesCount: 'módulos',
    prereqs: 'Requisitos Previos',
    knowledgeMap: 'Mapa de Conocimiento',
    knowledgeMapSub: 'Disponible sin conexión — toca un nodo para abrir la lección abajo',
    openLearnAnything: 'Cargado sin conexión ✓',
    curriculum: 'Plan de Estudios Técnico',
    fieldExercise: 'Práctica en Campo y Calculadora',
    applyInCalc: 'Ir a la Calculadora',
    markDone: 'Marcar completado',
    completed: 'Completado ✓',
    quizTitle: 'Examen de Certificación',
    quizSub: 'Responde correctamente todas las preguntas técnicas para certificar el módulo',
    checkQuiz: 'Comprobar respuestas',
    retakeQuiz: 'Reintentar',
    quizSuccess: '¡Excelente! Has aprobado la evaluación científica completa.',
    quizTryAgain: 'Revisa las explicaciones abajo e inténtalo nuevamente.',
    overallProgress: 'Progreso del curso',
    certified: 'Certificado ✓',
    tabs: {
      curriculum: 'Plan Completo',
      benchmarks: 'Parámetros Científicos',
      setup: 'Montaje y Rentabilidad',
      diagnostics: 'Diagnóstico y Riesgos',
      quiz: 'Examen Final',
    },
    benchmarksTitle: 'Parámetros Científicos y Límites Críticos',
    benchmarksSub: 'Rangos óptimos de operación y umbrales de alarma técnica',
    optimalLabel: 'Rango Óptimo',
    criticalLabel: 'Límite Crítico',
    referencesTitle: 'Referencias Institucionales',
    referencesSub: 'Estándares y fuentes científicas que respaldan este proyecto',
    economicsTitle: 'Perfil Económico y Rentabilidad',
    cycleLabel: 'Ciclo Operativo',
    costDriverLabel: 'Costo Principal',
    yieldTargetLabel: 'Meta de Rendimiento',
    marginTipLabel: 'Palanca de Margen',
    checklistTitle: 'Lista de Verificación en 4 Fases',
    checklistSub: 'Marca el progreso de montaje y operación — guardado localmente',
    checklistProgress: 'Avance de Montaje',
    resetChecklist: 'Reiniciar Lista',
    diagnosticsTitle: 'Matriz de Diagnóstico y Solución de Fallos',
    diagnosticsSub: 'Guía rápida de síntomas en campo, causa raíz y medida inmediata',
    symptomLabel: 'Síntoma / Falla',
    causeLabel: 'Causa Técnica',
    actionLabel: 'Acción Correctiva',
    nextLesson: 'Siguiente Módulo',
    scoreLabel: 'Puntuación',
  },
  de: {
    learnAnythingBadge: 'Vollständiger Projekt-Kurs',
    minutes: 'Min.',
    modulesCount: 'Module',
    prereqs: 'Grundlagen & Vorbereitung',
    knowledgeMap: 'Wissensgraph',
    knowledgeMapSub: 'Offline verfügbar — tippen Sie auf einen Punkt für die Lektion unten',
    openLearnAnything: 'Offline verfügbar ✓',
    curriculum: 'Technischer Lehrplan',
    fieldExercise: 'Praxis- & Rechnerübung',
    applyInCalc: 'Zum Rechner wechseln',
    markDone: 'Als erledigt markieren',
    completed: 'Erledigt ✓',
    quizTitle: 'Zertifizierungsprüfung',
    quizSub: 'Beantworten Sie alle Fachfragen korrekt für das Projekt-Zertifikat',
    checkQuiz: 'Antworten prüfen',
    retakeQuiz: 'Wiederholen',
    quizSuccess: 'Sehr gut! Sie haben alle Fachfragen erfolgreich bestanden.',
    quizTryAgain: 'Prüfen Sie die Erklärungen unten und versuchen Sie es erneut.',
    overallProgress: 'Fortschritt',
    certified: 'Zertifiziert ✓',
    tabs: {
      curriculum: 'Lehrplan',
      benchmarks: 'Richtwerte & Normen',
      setup: 'Aufbau & Wirtschaftlichkeit',
      diagnostics: 'Diagnose & Störungen',
      quiz: 'Abschlusstest',
    },
    benchmarksTitle: 'Wissenschaftliche Kennzahlen & Grenzwerte',
    benchmarksSub: 'Optimale Zielbereiche und kritische Warngrenzen im Betrieb',
    optimalLabel: 'Optimalbereich',
    criticalLabel: 'Kritischer Grenzwert',
    referencesTitle: 'Anerkannte Fachquellen',
    referencesSub: 'Institutionelle Handbücher und Normen für dieses Projekt',
    economicsTitle: 'Wirtschaftlichkeits- & Ertragsprofil',
    cycleLabel: 'Betriebszyklus',
    costDriverLabel: 'Hauptkostentreiber',
    yieldTargetLabel: 'Ertragsziel',
    marginTipLabel: 'Margen-Hebel',
    checklistTitle: '4-Phasen-Checkliste für Start & Betrieb',
    checklistSub: 'Haken Sie jeden Schritt ab — wird lokal gespeichert',
    checklistProgress: 'Bereitschaft',
    resetChecklist: 'Zurücksetzen',
    diagnosticsTitle: 'Fehler- & Risikodiagnose-Matrix',
    diagnosticsSub: 'Schnelle Zuordnung von Symptomen, Ursachen und Sofortmaßnahmen',
    symptomLabel: 'Symptom / Störung',
    causeLabel: 'Ursache',
    actionLabel: 'Sofortmaßnahme',
    nextLesson: 'Nächstes Modul',
    scoreLabel: 'Ergebnis',
  },
  zh: {
    learnAnythingBadge: '完整项目实战课程',
    minutes: '分钟',
    modulesCount: '章节',
    prereqs: '前置基础与准备',
    knowledgeMap: '关联知识路线图',
    knowledgeMapSub: '课程已内置离线可用 — 点击任意节点直接跳转展开对应章节',
    openLearnAnything: '应用内离线可用 ✓',
    curriculum: '技术与实操课程',
    fieldExercise: '田间与计算器实操',
    applyInCalc: '打开项目计算器',
    markDone: '标记完成',
    completed: '已完成 ✓',
    quizTitle: '结业能力测评',
    quizSub: '正确回答所有科学及工程问题即可获得项目认证徽章',
    checkQuiz: '提交试卷',
    retakeQuiz: '重新作答',
    quizSuccess: '恭喜！您已全面掌握本项目的核心科学标准。',
    quizTryAgain: '请查看下方解析提示后重新作答。',
    overallProgress: '项目学习进度',
    certified: '已认证 ✓',
    tabs: {
      curriculum: '完整课程',
      benchmarks: '科学指标',
      setup: '筹建与经济效益',
      diagnostics: '故障与诊断',
      quiz: '结业测试',
    },
    benchmarksTitle: '定量科学参数与工程控制指标',
    benchmarksSub: '用于质量控制与风险预警的核心运行区间和临界阈值',
    optimalLabel: '最佳目标区间',
    criticalLabel: '危险临界值',
    referencesTitle: '权威参考标准与机构资料',
    referencesSub: '支撑本课程设计的国际及区域科研技术指南',
    economicsTitle: '单位经济效益与成本结构',
    cycleLabel: '生产运营周期',
    costDriverLabel: '核心成本驱动',
    yieldTargetLabel: '实际产出目标',
    marginTipLabel: '增利关键点',
    checklistTitle: '四阶段项目落地与运维清单',
    checklistSub: '逐步核对场地、配方、日常SOP与销售进度 — 自动本地保存',
    checklistProgress: '落地准备度',
    resetChecklist: '重置清单',
    diagnosticsTitle: '常见故障与风险排查矩阵',
    diagnosticsSub: '快速关联现场异常现象、根本原因及紧急处置方案',
    symptomLabel: '异常症状 / 故障',
    causeLabel: '根本原因',
    actionLabel: '立即处理方案',
    nextLesson: '下一章',
    scoreLabel: '得分',
  },
};

function loadChecklistsFromStorage(): Record<string, Record<string, boolean>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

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

  const blueprint = useMemo(
    () => (activeCourse ? getCourseProjectBlueprint(activeCourse) : null),
    [activeCourse]
  );

  const [activeTab, setActiveTab] = useState<AcademyTab>('curriculum');
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    () => activeCourse?.modules[0]?.id || null
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [allChecklists, setAllChecklists] = useState<Record<string, Record<string, boolean>>>(() =>
    loadChecklistsFromStorage()
  );
  const [refsAccess, setRefsAccess] = useState<ReferencesAccessInfo>(() => getReferencesAccessInfo());
  const [refCodeInput, setRefCodeInput] = useState('');
  const [refFeedback, setRefFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const moduleRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const syncRefs = () => setRefsAccess(getReferencesAccessInfo());
    window.addEventListener(REFERENCES_ACCESS_EVENT, syncRefs);
    window.addEventListener('storage', syncRefs);
    return () => {
      window.removeEventListener(REFERENCES_ACCESS_EVENT, syncRefs);
      window.removeEventListener('storage', syncRefs);
    };
  }, []);

  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setActiveTab('curriculum');
    setExpandedModuleId(activeCourse?.modules[0]?.id || null);
    setRefFeedback(null);
  }, [activeCourse?.iconId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(allChecklists));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [allChecklists]);

  const handleUnlockRefs = (e: React.FormEvent) => {
    e.preventDefault();
    const res = unlockReferencesWithCode(refCodeInput);
    if (res.success) {
      setRefFeedback({ type: 'success', text: isAr ? res.messageAr : res.messageEn });
      setRefCodeInput('');
      setRefsAccess(getReferencesAccessInfo());
    } else {
      setRefFeedback({ type: 'error', text: isAr ? res.messageAr : res.messageEn });
    }
  };

  const handleLockRefs = () => {
    lockReferences();
    setRefFeedback(null);
    setRefsAccess(getReferencesAccessInfo());
  };

  if (!activeCourse || !blueprint) {
    return null;
  }

  const pct = getCourseCompletionPercent(activeCourse, progress);
  const completedIds = progress[activeCourse.iconId]?.completedModuleIds || [];
  const quizPassed = Boolean(progress[activeCourse.iconId]?.quizPassed);
  const allAnswered = activeCourse.quiz.every((_, i) => typeof quizAnswers[i] === 'number');
  const correctCount = activeCourse.quiz.filter((q, idx) => quizAnswers[idx] === q.correctIndex).length;
  const quizAllCorrect = quizSubmitted && correctCount === activeCourse.quiz.length;

  const courseChecklistState = allChecklists[activeCourse.iconId] || {};
  const totalChecklistItems = blueprint.checklist.reduce(
    (sum, ph) => sum + (isAr ? ph.itemsAr : ph.itemsEn).length,
    0
  );
  const checkedChecklistItems = blueprint.checklist.reduce((sum, ph) => {
    const items = isAr ? ph.itemsAr : ph.itemsEn;
    return (
      sum +
      items.filter((_, itemIdx) => Boolean(courseChecklistState[`${ph.phaseId}:${itemIdx}`])).length
    );
  }, 0);
  const checklistPct =
    totalChecklistItems > 0 ? Math.round((checkedChecklistItems / totalChecklistItems) * 100) : 0;

  const handleToggleChecklistItem = (key: string) => {
    setAllChecklists((prev) => {
      const curr = prev[activeCourse.iconId] || {};
      return {
        ...prev,
        [activeCourse.iconId]: {
          ...curr,
          [key]: !curr[key],
        },
      };
    });
  };

  const handleResetChecklist = () => {
    setAllChecklists((prev) => ({
      ...prev,
      [activeCourse.iconId]: {},
    }));
  };

  const handleJumpToModule = (modId: string) => {
    setActiveTab('curriculum');
    setExpandedModuleId(modId);
    setTimeout(() => {
      moduleRefs.current[modId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    if (correctCount === activeCourse.quiz.length) {
      onQuizPassed(activeCourse.iconId);
    }
  };

  const handleRetakeQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const tabMeta: { id: AcademyTab; icon: React.ReactNode; badge?: string }[] = [
    {
      id: 'curriculum',
      icon: <BookOpen className="size-3.5 shrink-0" />,
      badge: `${completedIds.length}/${activeCourse.modules.length}`,
    },
    {
      id: 'benchmarks',
      icon: <Gauge className="size-3.5 shrink-0" />,
      badge: `${blueprint.benchmarks.length}`,
    },
    {
      id: 'setup',
      icon: <ClipboardCheck className="size-3.5 shrink-0" />,
      badge: `${checklistPct}%`,
    },
    {
      id: 'diagnostics',
      icon: <Stethoscope className="size-3.5 shrink-0" />,
      badge: `${blueprint.diagnostics.length}`,
    },
    {
      id: 'quiz',
      icon: <Award className="size-3.5 shrink-0" />,
      badge: quizPassed ? '✓' : `${activeCourse.quiz.length}`,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Masterclass Header Card */}
      <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-emerald-50/70 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-violet-700 text-white px-2.5 py-0.5 text-[10px] font-bold">
              <Sparkles className="size-2.5" />
              <span>{copy.learnAnythingBadge}</span>
            </span>
            <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
              {isAr ? activeCourse.levelAr : activeCourse.levelEn}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
              <Clock className="size-2.5 text-violet-600" />
              <span>
                {activeCourse.durationMinutes} {copy.minutes}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
              <BookOpen className="size-2.5 text-emerald-600" />
              <span>
                {activeCourse.modules.length} {copy.modulesCount}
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

        {/* Course Title & Direct Calculator Action */}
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

        {/* Dual Progress Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700">{copy.checklistProgress}</span>
              <span className="text-sky-700 font-black">
                {checkedChecklistItems}/{totalChecklistItems} ({checklistPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-teal-500 transition-all duration-300"
                style={{ width: `${checklistPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Workspace Section Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
          {tabMeta.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-[11px] sm:text-xs font-extrabold transition cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.icon}
                <span className="truncate">{copy.tabs[tab.id]}</span>
                {tab.badge && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-black shrink-0 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: FULL CURRICULUM & KNOWLEDGE ROADMAP */}
      {activeTab === 'curriculum' && (
        <div className="space-y-4">
          {/* Interactive Knowledge Map */}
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                  >
                    <Check className="size-3 text-emerald-600 shrink-0" />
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
                        className={`inline-flex items-center justify-center size-5 rounded-md text-white text-[10px] font-black ${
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
                        {isAr ? `افتح المحور ${idx + 1} أدناه` : `Open Lesson ${idx + 1} below`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progressive Detailed Modules */}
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
                const nextMod = activeCourse.modules[idx + 1] || null;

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
                        <span className="hidden sm:inline-block rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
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
                        <ul className="space-y-2.5 pt-2">
                          {(isAr ? mod.keyPointsAr : mod.keyPointsEn).map((pt, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                            >
                              <span className="mt-1.5 size-1.5 rounded-full bg-emerald-600 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3 space-y-1.5">
                          <div className="text-[11px] font-extrabold text-amber-900 flex items-center gap-1.5">
                            <Sparkles className="size-3.5 text-amber-600" />
                            <span>{copy.fieldExercise}:</span>
                          </div>
                          <p className="text-xs text-amber-950/90 leading-relaxed">
                            {isAr ? mod.exerciseAr : mod.exerciseEn}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap items-center gap-2">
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

                            {nextMod && (
                              <button
                                type="button"
                                onClick={() => handleJumpToModule(nextMod.id)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 hover:bg-violet-100 px-3 py-2 text-xs font-extrabold text-violet-800 cursor-pointer transition"
                              >
                                <span>{copy.nextLesson}</span>
                                {isAr ? (
                                  <ArrowLeft className="size-3.5" />
                                ) : (
                                  <ArrowRight className="size-3.5" />
                                )}
                              </button>
                            )}
                          </div>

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
        </div>
      )}

      {/* TAB 2: SCIENTIFIC BENCHMARKS & HORIZONTAL INSTITUTIONAL REFERENCES */}
      {activeTab === 'benchmarks' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Gauge className="size-4 text-emerald-600" />
                <span>{copy.benchmarksTitle}</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{copy.benchmarksSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {blueprint.benchmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {isAr ? bm.labelAr : bm.labelEn}
                    </div>
                    <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 shrink-0">
                      {bm.unit}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2">
                      <div className="text-[10px] font-bold text-emerald-800">{copy.optimalLabel}</div>
                      <div className="text-xs sm:text-sm font-black text-emerald-950 mt-0.5">
                        {bm.optimalRange}
                      </div>
                    </div>

                    <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2">
                      <div className="text-[10px] font-bold text-rose-800">{copy.criticalLabel}</div>
                      <div className="text-xs sm:text-sm font-black text-rose-950 mt-0.5">
                        {bm.criticalLimit}
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                    {isAr ? bm.noteAr : bm.noteEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {['tilapia', 'carp', 'mullet', 'catfish_clarias', 'pikeperch_trout', 'aquaponics'].includes(activeCourse.iconId) && (
            <AmmoniaRiskCalculator lang={lang} />
          )}

          {['seabass', 'mariculture'].includes(activeCourse.iconId) && (
            <SeaCageCalculator lang={lang} />
          )}

          {/* Authoritative References — Permission-Gated */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  {refsAccess.unlocked ? (
                    <BookMarked className="size-4 text-emerald-700 shrink-0" />
                  ) : (
                    <Lock className="size-4 text-amber-700 shrink-0" />
                  )}
                  <span>{copy.referencesTitle}</span>
                </h3>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  {refsAccess.unlocked
                    ? copy.referencesSub
                    : isAr
                    ? 'قائمة المراجع العلمية لهذا المسار محمية — يُرجى الاستئذان من صاحب التطبيق أولاً قبل الإطلاع عليها.'
                    : lang === 'fr'
                    ? 'La liste des références de ce cours est protégée — veuillez demander la permission au propriétaire.'
                    : 'This course references list is protected — please request permission from the app owner first.'}
                </p>
              </div>

              {refsAccess.unlocked && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    <ShieldCheck className="size-3 shrink-0" />
                    <span>
                      {refsAccess.viaMaster
                        ? isAr ? 'وصول المالك' : 'Owner'
                        : refsAccess.isPermanent
                        ? isAr ? 'إذن دائم' : 'Permanent'
                        : isAr ? `${refsAccess.daysRemaining} يوم` : `${refsAccess.daysRemaining}d`}
                    </span>
                  </span>
                  {!refsAccess.viaMaster && (
                    <button
                      type="button"
                      onClick={handleLockRefs}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      <Lock className="size-3 shrink-0" />
                      <span>{isAr ? 'قفل' : 'Lock'}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {!refsAccess.unlocked ? (
              (() => {
                const courseTitle = isAr
                  ? activeCourse.titleAr
                  : activeCourse.titleEn;
                const { whatsappUrl, mailtoUrl } = getReferencesPermissionLinks(lang, courseTitle);
                return (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="size-3.5 shrink-0" />
                        <span>{isAr ? 'استئذان عبر واتساب' : lang === 'fr' ? 'Demander sur WhatsApp' : 'Ask on WhatsApp'}</span>
                      </a>
                      <a
                        href={mailtoUrl}
                        className="min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 px-3.5 py-1.5 text-xs font-bold transition-colors"
                      >
                        <Mail className="size-3.5 text-slate-600 shrink-0" />
                        <span>{isAr ? 'استئذان عبر الإيميل' : lang === 'fr' ? 'Demander par e-mail' : 'Ask via Email'}</span>
                      </a>
                    </div>

                    <form onSubmit={handleUnlockRefs} className="space-y-2">
                      <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                        <KeyRound className="size-3.5 text-emerald-700 shrink-0" />
                        <span>
                          {isAr
                            ? 'أدخل كود الإذن الذي حصلت عليه من صاحب التطبيق:'
                            : lang === 'fr'
                            ? "Entrez le code d'autorisation reçu du propriétaire :"
                            : 'Enter the permission code received from the owner:'}
                        </span>
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={refCodeInput}
                          onChange={(e) => {
                            setRefCodeInput(e.target.value);
                            if (refFeedback) setRefFeedback(null);
                          }}
                          placeholder="REF-..."
                          dir="ltr"
                          className="flex-1 min-h-[38px] rounded-lg border border-slate-300 bg-white focus:border-emerald-600 focus:outline-none px-3 py-1.5 text-xs font-mono text-slate-900 placeholder:text-slate-500"
                        />
                        <button
                          type="submit"
                          className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer shrink-0"
                        >
                          <Unlock className="size-3.5 shrink-0" />
                          <span>{isAr ? 'فتح المراجع' : lang === 'fr' ? 'Déverrouiller' : 'Unlock'}</span>
                        </button>
                      </div>
                      {refFeedback && (
                        <p
                          className={`text-xs font-semibold ${
                            refFeedback.type === 'error' ? 'text-rose-700' : 'text-emerald-700'
                          }`}
                        >
                          {refFeedback.text}
                        </p>
                      )}
                    </form>
                  </div>
                );
              })()
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {blueprint.references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2.5"
                  >
                    <span className="inline-flex items-center justify-center size-5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-black shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 leading-snug">{ref}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECT SETUP CHECKLIST & ECONOMICS / ROI */}
      {activeTab === 'setup' && (
        <div className="space-y-4">
          {/* Economics & ROI Card */}
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/50 p-4 sm:p-5 shadow-xs space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <TrendingUp className="size-4 text-emerald-600" />
                <span>{copy.economicsTitle}</span>
              </h3>
              <button
                type="button"
                onClick={() => onOpenCalculatorForIcon(activeCourse.iconId)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-[11px] font-extrabold transition cursor-pointer"
              >
                <Calculator className="size-3.5" />
                <span>{copy.applyInCalc}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1">
                <div className="text-[10px] font-extrabold text-slate-500">{copy.cycleLabel}</div>
                <div className="text-xs font-bold text-slate-900 leading-relaxed">
                  {isAr ? blueprint.economics.cycleAr : blueprint.economics.cycleEn}
                </div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-1">
                <div className="text-[10px] font-extrabold text-amber-800">{copy.costDriverLabel}</div>
                <div className="text-xs font-bold text-amber-950 leading-relaxed">
                  {isAr ? blueprint.economics.mainCostDriverAr : blueprint.economics.mainCostDriverEn}
                </div>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 space-y-1">
                <div className="text-[10px] font-extrabold text-sky-800">{copy.yieldTargetLabel}</div>
                <div className="text-xs font-bold text-sky-950 leading-relaxed">
                  {isAr ? blueprint.economics.yieldTargetAr : blueprint.economics.yieldTargetEn}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 space-y-1">
                <div className="text-[10px] font-extrabold text-emerald-800">{copy.marginTipLabel}</div>
                <div className="text-xs font-bold text-emerald-950 leading-relaxed">
                  {isAr ? blueprint.economics.marginTipAr : blueprint.economics.marginTipEn}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Phase Interactive Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="size-4 text-sky-600" />
                  <span>{copy.checklistTitle}</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{copy.checklistSub}</p>
              </div>

              {checkedChecklistItems > 0 && (
                <button
                  type="button"
                  onClick={handleResetChecklist}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-700 cursor-pointer transition"
                >
                  <RotateCcw className="size-3" />
                  <span>{copy.resetChecklist}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {blueprint.checklist.map((phase, pIdx) => {
                const items = isAr ? phase.itemsAr : phase.itemsEn;
                const phaseDoneCount = items.filter((_, iIdx) =>
                  Boolean(courseChecklistState[`${phase.phaseId}:${iIdx}`])
                ).length;

                return (
                  <div
                    key={phase.phaseId}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-slate-900">
                        {isAr ? phase.phaseAr : phase.phaseEn}
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-black shrink-0 ${
                          phaseDoneCount === items.length
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {phaseDoneCount}/{items.length}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {items.map((itemText, itemIdx) => {
                        const itemKey = `${phase.phaseId}:${itemIdx}`;
                        const isChecked = Boolean(courseChecklistState[itemKey]);

                        return (
                          <button
                            key={`${pIdx}-${itemIdx}`}
                            type="button"
                            onClick={() => handleToggleChecklistItem(itemKey)}
                            className={`w-full text-start rounded-lg border px-2.5 py-2 text-xs transition flex items-start gap-2 cursor-pointer ${
                              isChecked
                                ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                            }`}
                          >
                            <span
                              className={`mt-0.5 size-4 rounded-md flex items-center justify-center shrink-0 border ${
                                isChecked
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'bg-white border-slate-300'
                              }`}
                            >
                              {isChecked && <Check className="size-3" />}
                            </span>
                            <span className={isChecked ? 'line-through opacity-80' : ''}>
                              {itemText}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DIAGNOSTICS & TROUBLESHOOTING MATRIX */}
      {activeTab === 'diagnostics' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Stethoscope className="size-4 text-rose-600" />
              <span>{copy.diagnosticsTitle}</span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">{copy.diagnosticsSub}</p>
          </div>

          <div className="space-y-3">
            {blueprint.diagnostics.map((row, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3"
              >
                <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 space-y-1">
                  <div className="text-[10px] font-extrabold text-rose-800 flex items-center gap-1">
                    <AlertTriangle className="size-3 shrink-0" />
                    <span>{copy.symptomLabel}</span>
                  </div>
                  <div className="text-xs font-bold text-rose-950 leading-relaxed">
                    {isAr ? row.symptomAr : row.symptomEn}
                  </div>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3 space-y-1">
                  <div className="text-[10px] font-extrabold text-amber-800">{copy.causeLabel}</div>
                  <div className="text-xs font-semibold text-amber-950 leading-relaxed">
                    {isAr ? row.causeAr : row.causeEn}
                  </div>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 space-y-1">
                  <div className="text-[10px] font-extrabold text-emerald-800 flex items-center gap-1">
                    <Wrench className="size-3 shrink-0" />
                    <span>{copy.actionLabel}</span>
                  </div>
                  <div className="text-xs font-bold text-emerald-950 leading-relaxed">
                    {isAr ? row.actionAr : row.actionEn}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: MASTERY CERTIFICATION EXAM */}
      {activeTab === 'quiz' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <HelpCircle className="size-4 text-violet-600" />
                <span>{copy.quizTitle}</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{copy.quizSub}</p>
            </div>
            <div className="flex items-center gap-2">
              {quizSubmitted && (
                <span
                  className={`rounded-xl px-2.5 py-1 text-[11px] font-black border ${
                    quizAllCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-amber-300 bg-amber-50 text-amber-800'
                  }`}
                >
                  {copy.scoreLabel}: {correctCount}/{activeCourse.quiz.length}
                </span>
              )}
              {quizPassed && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 text-white px-2.5 py-1 text-[11px] font-black">
                  <Award className="size-3.5" />
                  <span>{copy.certified}</span>
                </span>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {activeCourse.quiz.map((q, qIdx) => {
              const selected = quizAnswers[qIdx];
              const options = isAr ? q.optionsAr : q.optionsEn;
              return (
                <div
                  key={qIdx}
                  className="rounded-xl bg-slate-50/70 border border-slate-200 p-3.5 space-y-2.5"
                >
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
                          {quizSubmitted && isRight && (
                            <Check className="size-4 text-emerald-600 shrink-0" />
                          )}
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
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 text-white font-extrabold px-4 py-2.5 text-xs shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
              >
                <Award className="size-4" />
                <span>{copy.checkQuiz}</span>
              </button>

              {quizSubmitted && !quizAllCorrect && (
                <button
                  type="button"
                  onClick={handleRetakeQuiz}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 cursor-pointer transition"
                >
                  <RotateCcw className="size-3.5" />
                  <span>{copy.retakeQuiz}</span>
                </button>
              )}
            </div>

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
      )}
    </div>
  );
};
