import { useState } from 'react';
import { Download, ArrowRight } from 'lucide-react';
import {
  IMAGES,
  RICE_VARIETIES,
  type Language,
  type PageRoute,
  type RiceVariety,
} from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface VarietiesPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { variety?: string; scrollToId?: string }) => void;
  onOpenSpecModal: (variety: RiceVariety) => void;
}

export function VarietiesPage({ lang, onNavigate, onOpenSpecModal }: VarietiesPageProps) {
  const [segmentFilter, setSegmentFilter] = useState<'all' | 'fragrant' | 'sushi' | 'commercial'>('all');

  const filteredVarieties = RICE_VARIETIES.filter((v) => {
    if (segmentFilter === 'all') return true;
    if (segmentFilter === 'fragrant') return v.id === 'st25' || v.id === 'jasmine';
    if (segmentFilter === 'sushi') return v.id === 'japonica';
    return v.id === 'whiterice';
  });

  const handleDownloadCsv = () => {
    const header = ['Variety', 'Origin', 'HS Code', 'Broken Rate', 'Max Moisture', 'Grain Length', 'Purity', 'MOQ', 'FOB Estimate'];
    const rows = RICE_VARIETIES.map((v) => [
      v.name[lang],
      v.shortOriginSpec[lang],
      v.hsCode,
      v.brokenRate,
      v.maxMoisture,
      v.grainLength,
      v.purity,
      v.moq,
      v.fobEstimate,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mekong-Grain-Lab-Spec-Matrix.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 flex flex-col gap-section py-gutter-xl pb-section">
      {/* Editorial Header + Trio Visual */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {lang === 'vi' ? 'Danh mục giống gạo xuất khẩu' : 'Export Rice Varieties Catalog'}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            {lang === 'vi'
              ? 'Bảng đối chiếu thông số kỹ thuật chuẩn xuất khẩu'
              : 'Export-grade technical specification comparison matrix'}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-2xl">
            {lang === 'vi'
              ? 'So sánh trực quan tỷ lệ gạo tấm, độ ẩm, chiều dài hạt và tiêu chuẩn đánh bóng của 4 dòng gạo chủ lực để lựa chọn đúng phân khúc thị trường nhập khẩu.'
              : 'Compare broken ratios, moisture tolerances, kernel lengths, and polishing grades across our four flagship export varieties.'}
          </p>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-outline-variant h-64">
          <ResilientImage
            src={IMAGES.varietiesTrio}
            alt={
              lang === 'vi'
                ? 'Ba loại gạo ST25, Jasmine và Japonica'
                : 'Comparison bowls of ST25, Jasmine 85, and Japonica rice'
            }
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Technical Specification Comparison Table */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg text-on-surface">
              {lang === 'vi'
                ? 'Thông số phòng thí nghiệm (Lab Spec Matrix)'
                : 'Laboratory Spec Matrix'}
            </h2>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant w-fit">
              {(
                [
                  { id: 'all', vi: 'Tất cả (4)', en: 'All (4)' },
                  { id: 'fragrant', vi: 'Gạo thơm', en: 'Fragrant' },
                  { id: 'sushi', vi: 'Sushi hạt tròn', en: 'Short-Grain' },
                  { id: 'commercial', vi: 'Thương mại', en: 'Commercial' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSegmentFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer whitespace-nowrap ${
                    segmentFilter === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab[lang]}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>
              {lang === 'vi' ? 'Tải trọn bộ Spec Sheet (CSV)' : 'Download Full Spec Matrix (CSV)'}
            </span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-outline-variant bg-surface">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container border-b border-outline-variant">
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Giống gạo' : 'Variety'}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Tỷ lệ tấm' : 'Broken'}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Độ ẩm tối đa' : 'Max Moisture'}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Chiều dài hạt' : 'Grain Length'}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Độ thuần' : 'Purity'}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  MOQ
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant text-right">
                  {lang === 'vi' ? 'Thao tác' : 'Action'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-sm tabular-nums">
              {filteredVarieties.map((v) => (
                <tr
                  key={v.id}
                  onClick={() => onOpenSpecModal(v)}
                  className="hover:bg-surface-container-low cursor-pointer transition-colors"
                >
                  <td className="px-gutter-lg py-4">
                    <div className="flex flex-col">
                      <span className="font-headline text-headline-sm text-on-surface">{v.name[lang]}</span>
                      <span className="text-on-surface-variant">{v.shortOriginSpec[lang]}</span>
                    </div>
                  </td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.brokenRate}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.maxMoisture}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.grainLength}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.purity}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.moq}</td>
                  <td className="px-gutter-lg py-4 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('contact', { variety: v.code, scrollToId: 'rfq-form' });
                      }}
                      className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>{lang === 'vi' ? 'Đặt mẫu' : 'Sample'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
