import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, ArrowUpRight, Landmark } from 'lucide-react';
import { Language } from '../types';
import { getInstitutesDirectory, InstituteDirectoryEntry } from '../data/institutesDirectoryData';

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
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [query, setQuery] = useState('');

  const directory = useMemo(() => getInstitutesDirectory(lang), [lang]);

  const totalCoveredCount = useMemo(
    () => directory.reduce((acc, entry) => acc + entry.modules.length, 0),
    [directory]
  );

  const filteredEntries = useMemo(() => {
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
  }, [directory, domainFilter, query]);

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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Landmark className="size-3.5 text-emerald-600 shrink-0" />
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
              <span className="font-mono tabular-nums text-emerald-700">
                {totalCoveredCount} {pick(lang, 'أيقونة موثقة', 'documented icons')}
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
            <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
              {pick(
                lang,
                'تجد هنا المصادر التقنية والأكاديمية خلف كل حاسبة في التطبيق (بما في ذلك الغابات INRF، الطاقات المتجددة CDER، الدستور الغذائي Codex، الصوف IWTO، الزراعة الطبيعية KNF، إضافة إلى ITELV وCNRDPA وITGC وITCMI وITAFV وITDAS وISA). اضغط على أي أيقونة أدناه لفتح حاسبتها مباشرة.',
                'Explore the verified agricultural, engineering, food-safety, and livestock references behind every calculator (including INRF forestry, CDER solar/biogas, Codex Alimentarius, IWTO wool, KNF bio-ferments, plus ITELV, CNRDPA, ITGC, ITCMI, ITAFV, ITDAS & ISA). Click any module button below to jump straight to its calculator.',
                'Retrouvez ici les références techniques de chaque calculateur (INRF, CDER, Codex Alimentarius, IWTO, KNF, ITELV, CNRDPA, ITGC, ITCMI, ITAFV, ITDAS et ISA). Cliquez sur un module pour ouvrir son calculateur.'
              )}
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="size-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(lang, 'ابحث بمعهد، كتاب، أو أيقونة (مثل CDER, صوف, طماطم)...', 'Filter by institute, topic or module...')}
              className="w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:outline-none py-2 ps-9 pe-8 text-xs text-slate-800 placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-2 px-1.5 py-0.5 text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Clean Segmented Domain Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-3">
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
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Institute Cards Grid */}
        {filteredEntries.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500">
            {pick(lang, 'لا توجد مراجع مطابقة لبحثك. جرّب كلمة أخرى.', 'No institutes matched your search filter.')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {filteredEntries.map((entry) => (
              <article
                key={entry.id}
                className="min-w-0 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50/40 p-4 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <div className="text-xs font-mono font-bold text-emerald-700 tracking-wide truncate">
                        {entry.acronym}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {entry.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 max-w-full flex items-center gap-1">
                      <ExternalLink className="size-3 text-slate-400 shrink-0" />
                      <span className="truncate">{entry.officialNote}</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {entry.summary}
                  </p>

                  {/* Core Publications List */}
                  <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 space-y-1">
                    <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                      <BookOpen className="size-3 text-emerald-600" />
                      <span>{pick(lang, 'الوثائق والدلائل المرجعية:', 'Core Technical Manuals:')}</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {entry.publications.map((pub, idx) => (
                        <li key={idx} className="leading-snug flex items-start gap-1.5">
                          <span className="text-emerald-600 font-mono text-[11px] mt-0.5">—</span>
                          <span>{pub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Clickable Connected Icons / Modules */}
                <div className="pt-2 border-t border-slate-200/70 space-y-1.5 min-w-0">
                  <div className="text-[11px] font-semibold text-slate-500">
                    {pick(lang, 'الأيقونات والحاسبات المرتبطة بهذه المرجعية:', 'Connected App Modules & Benchmarks:')}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 w-full">
                    {entry.modules.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => onOpenModule(mod.id)}
                        className="min-h-[44px] min-w-0 w-full group text-start rounded-lg border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 px-2.5 py-2 transition flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-slate-800 group-hover:text-emerald-800 truncate">
                            {mod.label}
                          </div>
                          <div className="text-[10px] font-mono tabular-nums text-slate-500 truncate">
                            {mod.benchmark}
                          </div>
                        </div>
                        <ArrowUpRight className="size-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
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
