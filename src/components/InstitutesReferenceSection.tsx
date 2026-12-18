import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Search,
  ArrowUpRight,
  Landmark,
  Lock,
  Unlock,
  KeyRound,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../types';
import { getInstitutesDirectory, InstituteDirectoryEntry } from '../data/institutesDirectoryData';
import {
  REFERENCES_ACCESS_EVENT,
  ReferencesAccessInfo,
  getReferencesAccessInfo,
  getReferencesPermissionLinks,
  lockReferences,
  unlockReferencesWithCode,
} from '../utils/referencesAccess';

interface InstitutesReferenceSectionProps {
  lang: Language;
  onOpenModule: (moduleId: string) => void;
}

type DomainFilter = 'all' | InstituteDirectoryEntry['domainGroup'];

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

export const InstitutesReferenceSection: React.FC<InstitutesReferenceSectionProps> = ({
  lang,
  onOpenModule,
}) => {
  const [accessInfo, setAccessInfo] = useState<ReferencesAccessInfo>(() => getReferencesAccessInfo());
  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const sync = () => setAccessInfo(getReferencesAccessInfo());
    window.addEventListener(REFERENCES_ACCESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(REFERENCES_ACCESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const isUnlocked = accessInfo.unlocked;

  // Only load directory data when unlocked so locked DOM never holds reference names or citations
  const directory = useMemo(
    () => (isUnlocked ? getInstitutesDirectory(lang) : []),
    [isUnlocked, lang]
  );

  const totalCoveredCount = useMemo(
    () => directory.reduce((acc, entry) => acc + entry.modules.length, 0),
    [directory]
  );

  const filteredEntries = useMemo(() => {
    if (!isUnlocked) return [];
    const q = query.trim().toLowerCase();
    return directory.filter((entry) => {
      if (domainFilter !== 'all' && entry.domainGroup !== domainFilter) return false;
      if (!q) return true;
      const haystack = [
        entry.acronym,
        entry.name,
        entry.regionScope,
        entry.summary,
        ...entry.publications,
        ...entry.modules.map((m) => `${m.label} ${m.id} ${m.benchmark}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [isUnlocked, directory, domainFilter, query]);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = unlockReferencesWithCode(codeInput);
    if (res.success) {
      setFeedback({ type: 'success', text: lang === 'ar' ? res.messageAr : res.messageEn });
      setCodeInput('');
      setAccessInfo(getReferencesAccessInfo());
    } else {
      setFeedback({ type: 'error', text: lang === 'ar' ? res.messageAr : res.messageEn });
    }
  };

  const handleLockClick = () => {
    lockReferences();
    setFeedback(null);
    setAccessInfo(getReferencesAccessInfo());
  };

  // ==================== LOCKED VIEW (Zero References Exposed) ====================
  if (!isUnlocked) {
    const { whatsappUrl, mailtoUrl } = getReferencesPermissionLinks(lang);
    return (
      <section
        id="institutes-reference-section"
        aria-label={pick(
          lang,
          'قائمة المراجع محمية وتتطلب إذناً مسبقاً',
          'References list is protected and requires prior permission',
          'Liste des références protégée — autorisation requise'
        )}
        className="mt-10 pt-8 border-t border-slate-200 no-print"
      >
        <div className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="size-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Lock className="size-6 text-amber-700" />
            </div>
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                <span>
                  {pick(
                    lang,
                    'وصول محمي — بإذن مسبق فقط',
                    'Protected Access — Prior Permission Required',
                    'Accès protégé — Autorisation préalable requise'
                  )}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {pick(
                  lang,
                  'قائمة المراجع والمصادر العلمية محمية',
                  'Scientific References List Is Protected',
                  'La liste des références scientifiques est protégée'
                )}
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-2xl">
                {pick(
                  lang,
                  'حفاظاً على الجهد البحثي وحقوق التوثيق، لا تُعرض قائمة المراجع والمصادر العلمية للعامة. إذا كنت ترغب في الإطلاع عليها، يُرجى الاستئذان من صاحب التطبيق أولاً للحصول على كود إذن خاص.',
                  'To protect research curation and documentation rights, the full references list is hidden from public view. If you would like to view it, please request permission from the app owner first to receive an access code.',
                  "Afin de préserver le travail de documentation, la liste des références scientifiques n'est pas exposée publiquement. Veuillez demander l'autorisation au propriétaire de l'application pour obtenir un code d'accès."
                )}
              </p>
            </div>
          </div>

          {/* Permission Request Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold transition-colors"
            >
              <MessageCircle className="size-4 shrink-0" />
              <span>
                {pick(
                  lang,
                  'استئذان عبر واتساب',
                  'Request Permission on WhatsApp',
                  'Demander sur WhatsApp'
                )}
              </span>
            </a>

            <a
              href={mailtoUrl}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 px-4 py-2 text-xs font-bold transition-colors"
            >
              <Mail className="size-4 text-slate-600 shrink-0" />
              <span>
                {pick(
                  lang,
                  'استئذان عبر البريد الإلكتروني',
                  'Request Permission via Email',
                  'Demander par e-mail'
                )}
              </span>
            </a>
          </div>

          {/* Permission Code Form */}
          <form
            onSubmit={handleUnlockSubmit}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4 space-y-2.5"
          >
            <label
              htmlFor="refs-permission-code-input"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
            >
              <KeyRound className="size-3.5 text-emerald-700 shrink-0" />
              <span>
                {pick(
                  lang,
                  'هل لديك كود إذن مسبق؟ أدخله هنا لفتح قائمة المراجع:',
                  'Already have a permission code? Enter it below to unlock:',
                  "Vous avez déjà un code d'autorisation ? Saisissez-le ici :"
                )}
              </span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="refs-permission-code-input"
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  if (feedback) setFeedback(null);
                }}
                placeholder={pick(
                  lang,
                  'أدخل كود الإذن هنا (مثال: REF-...)',
                  'Enter permission code (e.g. REF-...)',
                  'Entrez le code (ex. REF-...)'
                )}
                dir="ltr"
                className="flex-1 min-h-[42px] rounded-xl border border-slate-300 bg-white focus:border-emerald-600 focus:outline-none px-3 py-2 text-xs font-mono text-slate-900 placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Unlock className="size-4 shrink-0" />
                <span>{pick(lang, 'فتح المراجع', 'Unlock References', 'Déverrouiller')}</span>
              </button>
            </div>
            {feedback && (
              <p
                className={`text-xs font-semibold pt-0.5 ${
                  feedback.type === 'error' ? 'text-rose-700' : 'text-emerald-700'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </form>
        </div>
      </section>
    );
  }

  // ==================== UNLOCKED VIEW (Full Directory) ====================
  const filterTabs: { id: DomainFilter; label: string }[] = [
    { id: 'all', label: pick(lang, `كل المعاهد (${totalCoveredCount})`, `All Institutes (${totalCoveredCount})`) },
    { id: 'forestry_energy', label: pick(lang, 'INRF و CDER (غابات وطاقة)', 'INRF & CDER (Forest & Solar)') },
    { id: 'agro_codex', label: pick(lang, 'Codex و IWTO و KNF (تحويل وصوف)', 'Codex, IWTO & KNF (Food/Wool)') },
    { id: 'livestock_aqua', label: pick(lang, 'ITELV و ISA و CNRDPA (حيوانية ومائية)', 'ITELV, ISA & CNRDPA (Stock)') },
    { id: 'crops_orchards', label: pick(lang, 'ITGC و ITCMI و ITDAS (محاصيل وبساتين)', 'ITGC, ITCMI & ITDAS (Crops)') },
  ];

  return (
    <section
      id="institutes-reference-section"
      aria-label={pick(lang, 'دليل المراجع العلمية والمعاهد التقنية المعتمدة', 'Scientific References & Technical Institutes Directory')}
      className="mt-10 pt-8 border-t border-slate-200 no-print"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="text-xs font-medium text-slate-600 flex flex-wrap items-center gap-2">
              <Landmark className="size-3.5 text-emerald-700 shrink-0" />
              <span>
                {pick(
                  lang,
                  'المكتبة المرجعية الشاملة لجميع أيقونات التطبيق',
                  'Complete Open Reference Directory for Every Module',
                  'Annuaire Technique des Instituts & Normes',
                  'Directorio Oficial de Institutos Técnicos',
                  'Vollständiges Fach- und Institutsverzeichnis',
                  '全模块官方技术机构与标准文献库'
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-emerald-700 font-semibold">
                {totalCoveredCount} {pick(lang, 'أيقونة موثقة', 'documented icons')}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="size-3 shrink-0" />
                <span>
                  {accessInfo.viaMaster
                    ? pick(lang, 'مفتوح للمالك', 'Owner Access', 'Accès propriétaire')
                    : accessInfo.isPermanent
                    ? pick(lang, 'إذن دائم', 'Permanent Access', 'Accès permanent')
                    : pick(
                        lang,
                        `إذن صالح (${accessInfo.daysRemaining} يوم)`,
                        `Access (${accessInfo.daysRemaining}d left)`,
                        `Accès (${accessInfo.daysRemaining}j)`
                      )}
                </span>
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {pick(
                lang,
                'المراجع العلمية والمعاهد الوطنية والدولية المعتمدة',
                'Technical Institutes, Field Manuals & Scientific Benchmarks',
                'Références Scientifiques, Manuels Techniques & Instituts',
                'Referencias Científicas, Manuales e Institutos Técnicos',
                'Technische Institute, Handbücher & Wissenschaftliche Normen',
                '技术研究院、田间操作手册与权威基准库'
              )}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {pick(
                lang,
                'تجد هنا المصادر التقنية والأكاديمية خلف كل حاسبة في التطبيق (بما في ذلك الغابات INRF، الطاقات المتجددة CDER، الدستور الغذائي Codex، الصوف IWTO، الزراعة الطبيعية KNF، إضافة إلى ITELV وCNRDPA وITGC وITCMI وITAFV وITDAS وISA). اضغط على أي أيقونة أدناه لفتح حاسبتها مباشرة.',
                'Explore the verified agricultural, engineering, food-safety, and livestock references behind every calculator (including INRF forestry, CDER solar/biogas, Codex Alimentarius, IWTO wool, KNF bio-ferments, plus ITELV, CNRDPA, ITGC, ITCMI, ITAFV, ITDAS & ISA). Click any module button below to jump straight to its calculator.',
                'Retrouvez ici les références techniques de chaque calculateur (INRF, CDER, Codex Alimentarius, IWTO, KNF, ITELV, CNRDPA, ITGC, ITCMI, ITAFV, ITDAS et ISA). Cliquez sur un module pour ouvrir son calculateur.'
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0 w-full lg:w-72">
            {!accessInfo.viaMaster && (
              <button
                type="button"
                onClick={handleLockClick}
                className="min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
              >
                <Lock className="size-3.5 shrink-0" />
                <span>{pick(lang, 'إعادة قفل المراجع', 'Lock References', 'Verrouiller')}</span>
              </button>
            )}

            <div className="relative w-full">
              <Search className="size-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={pick(lang, 'ابحث بمعهد، كتاب، أو أيقونة (مثل CDER, صوف, طماطم)...', 'Filter by institute, topic or module...')}
                className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-none py-2 ps-9 pe-8 text-xs text-slate-900 placeholder:text-slate-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 -translate-y-1/2 end-2 px-1.5 py-0.5 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Segmented Domain Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
          {filterTabs.map((tab) => {
            const active = domainFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Full-Width Natural Horizontal Bibliography List */}
        {filteredEntries.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600">
            {pick(lang, 'لا توجد مراجع مطابقة لبحثك. جرّب كلمة أخرى.', 'No institutes matched your search filter.')}
          </div>
        ) : (
          <ol className="w-full min-w-0 border-t border-b border-slate-200">
            {filteredEntries.map((entry, idx) => (
              <li
                key={entry.id}
                className="w-full min-w-0 py-4 px-1 sm:px-2 space-y-2 border-b border-slate-200 last:border-b-0 hover:bg-slate-50/60 transition-colors"
              >
                {/* Line 1: Full-width horizontal title line */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 w-full">
                  <h3 className="text-sm font-bold text-slate-900 leading-relaxed">
                    <span className="font-mono text-emerald-700 tabular-nums me-1.5">
                      {idx + 1}.
                    </span>
                    <span className="font-mono text-emerald-700 me-1.5">
                      {entry.acronym}
                    </span>
                    <span className="text-slate-500 mx-1">—</span>
                    <span>{entry.name}</span>
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 shrink-0">
                    <ExternalLink className="size-3 text-slate-500 shrink-0" />
                    <span>{entry.officialNote}</span>
                  </span>
                </div>

                {/* Line 2: Full-width normal horizontal prose */}
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed w-full">
                  <span className="font-bold text-slate-800">
                    {entry.regionScope}:{' '}
                  </span>
                  <span>{entry.summary}</span>
                </p>

                {/* Line 3: Horizontal inline citation list */}
                <p className="text-xs text-slate-600 leading-relaxed w-full flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700 shrink-0">
                    <BookOpen className="size-3.5 text-emerald-700 shrink-0" />
                    <span>{pick(lang, 'الدلائل المرجعية:', 'Manuals:', 'Manuels :', 'Manuales:', 'Handbücher:', '参考文献：')}</span>
                  </span>
                  <span>{entry.publications.join(' · ')}</span>
                </p>

                {/* Line 4: Horizontal inline clickable module links */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 w-full">
                  <span className="text-[11px] font-semibold text-slate-600 me-1">
                    {pick(lang, 'الأيقونات المرتبطة:', 'Modules:', 'Modules :', 'Módulos:', 'Module:', '关联模块：')}
                  </span>
                  {entry.modules.map((mod) => (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onOpenModule(mod.id)}
                      title={mod.benchmark}
                      className="min-h-[36px] group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 hover:border-emerald-400 hover:bg-emerald-50/60 px-2.5 py-1 text-xs transition cursor-pointer"
                    >
                      <span className="font-semibold text-slate-800 group-hover:text-emerald-800">
                        {mod.label}
                      </span>
                      <span className="text-[10px] font-mono tabular-nums text-slate-600">
                        ({mod.benchmark})
                      </span>
                      <ArrowUpRight className="size-3 text-slate-500 group-hover:text-emerald-700 shrink-0" />
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}

        {/* Explicit Practical Disclaimer */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600 leading-relaxed">
          {pick(
            lang,
            'ملاحظة مهنية: الدلائل والمعادلات المعروضة مقتبسة من النشرات التقنية الرسمية المذكورة لأغراض التخطيط الزراعي والهندسي المبدئي. للتشخيص البيطري، وصف اللقاحات، أو اعتماد المشاريع الكبرى يُرجى استشارة الطبيب البيطري أو المهندس الفلاحي المعتمد محلياً.',
            'Technical Disclaimer: Formulas and benchmarks reflect published research guidelines for planning and estimation. Always consult a licensed veterinarian, agronomist, or local agricultural chamber for herd diagnostics, vaccine schedules, or structural certification.'
          )}
        </div>
      </div>
    </section>
  );
};
