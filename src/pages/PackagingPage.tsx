import { useState } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import { IMAGES, PACKAGING_OPTIONS, type Language, type PageRoute } from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface PackagingPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { packaging?: string; port?: string; scrollToId?: string }) => void;
}

export function PackagingPage({ lang, onNavigate }: PackagingPageProps) {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(PACKAGING_OPTIONS[1].id);
  const [containerType, setContainerType] = useState<'20ft' | '40ft'>('20ft');
  const [containerCount, setContainerCount] = useState<number>(2);

  const selectedPkg = PACKAGING_OPTIONS.find((p) => p.id === selectedPkgId) || PACKAGING_OPTIONS[1];
  const mtPerContainer = containerType === '20ft' ? selectedPkg.mtPer20ft : selectedPkg.mtPer40ft;
  const unitsPerContainer = containerType === '20ft' ? selectedPkg.unitsPer20ft : selectedPkg.unitsPer40ft;
  const totalMt = mtPerContainer * containerCount;
  const totalUnits = unitsPerContainer * containerCount;

  return (
    <main className="flex-1 flex flex-col gap-section py-gutter-xl pb-section">
      {/* Editorial Header + Packaging Visual */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {lang === 'vi' ? 'Đóng gói & Gia công OEM' : 'Packaging & Private Label OEM'}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            {lang === 'vi'
              ? 'Bao bì chuẩn xuất khẩu & Dịch vụ Private Label trọn gói'
              : 'Export-grade packaging & turnkey Private Label services'}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {lang === 'vi'
              ? 'Đáp ứng đầy đủ quy cách từ túi bán lẻ 1kg hút chân không đến bao PP 25kg, bao jumbo 50kg và gia công thương hiệu riêng cho chuỗi siêu thị quốc tế.'
              : 'Full format coverage from 1kg vacuum-sealed retail pouches to 25kg BOPP bags, 50kg jumbo sacks, and supermarket private-label printing.'}
          </p>
        </div>
        <div className="lg:col-span-6 overflow-hidden rounded-lg border border-outline-variant h-72">
          <ResilientImage
            src={IMAGES.packagingOem}
            alt={
              lang === 'vi'
                ? 'Giải pháp bao bì bán lẻ 1kg và bao PP 25kg'
                : '1kg retail pouch and 25kg PP export packaging solutions'
            }
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Container Loading Reference Bento */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {lang === 'vi' ? 'Định mức xếp container' : 'Container Loading Standards'}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">
            {lang === 'vi' ? 'Tối ưu tải trọng 20ft FCL & 40ft FCL' : 'Optimized 20ft FCL & 40ft FCL payloads'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {PACKAGING_OPTIONS.map((pkg) => {
            const isSelected = selectedPkgId === pkg.id;
            return (
              <article
                key={pkg.id}
                onClick={() => setSelectedPkgId(pkg.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPkgId(pkg.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-lg p-gutter-xl flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-150 ${
                  pkg.highlight
                    ? 'bg-primary text-on-primary'
                    : isSelected
                      ? 'bg-surface-container-high border border-primary'
                      : 'bg-surface-container border border-outline-variant hover:bg-surface-container-high'
                }`}
              >
                <header className="flex items-center justify-between">
                  <span
                    className={`font-headline text-headline-sm ${
                      pkg.highlight ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {pkg.title[lang]}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-label text-label-md whitespace-nowrap ${
                      pkg.highlight
                        ? 'bg-accent text-on-accent'
                        : 'bg-surface text-primary border border-outline-variant'
                    }`}
                  >
                    {pkg.material}
                  </span>
                </header>
                <div className="flex flex-col gap-1 tabular-nums">
                  <span
                    className={`font-display text-display-md-mobile ${
                      pkg.highlight ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {pkg.id === 'oem'
                      ? lang === 'vi'
                        ? `${pkg.leadTimeDays} ngày`
                        : `${pkg.leadTimeDays} days`
                      : `${pkg.mtPer20ft} MT`}
                  </span>
                  <span
                    className={`font-body text-body-sm ${
                      pkg.highlight ? 'text-on-primary/85' : 'text-on-surface-variant'
                    }`}
                  >
                    {pkg.loadingNote20ft[lang]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Container Payload & OEM Calculator */}
        <div className="rounded-lg bg-surface border border-outline-variant p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-md text-on-surface">
                {lang === 'vi' ? 'Tính toán tải trọng & số lượng bao FCL' : 'FCL Payload & Bag Estimator'}
              </h3>
            </div>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container border border-outline-variant">
              {(['20ft', '40ft'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setContainerType(type)}
                  className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                    containerType === type
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {type.toUpperCase()} FCL
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-5 flex flex-col gap-2">
              <div className="flex items-center justify-between font-label text-label-md text-on-surface">
                <span>{lang === 'vi' ? 'Số lượng container' : 'Container Count'}</span>
                <span className="tabular-nums text-primary">
                  {containerCount} × {containerType.toUpperCase()} FCL
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={containerCount}
                onChange={(e) => setContainerCount(Number(e.target.value))}
                aria-label={lang === 'vi' ? 'Số lượng container' : 'Container count'}
                className="w-full accent-primary cursor-pointer"
              />
              <span className="font-body text-body-sm text-on-surface-variant">
                {lang === 'vi' ? 'Quy cách đang chọn:' : 'Selected format:'}{' '}
                <strong className="text-on-surface">{selectedPkg.title[lang]}</strong>
              </span>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-3 tabular-nums">
              <div className="rounded-md bg-surface-container p-4 border border-outline-variant">
                <span className="block font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Tổng trọng lượng' : 'Total Payload'}
                </span>
                <span className="font-headline text-headline-md text-on-surface">{totalMt} MT</span>
              </div>
              <div className="rounded-md bg-surface-container p-4 border border-outline-variant">
                <span className="block font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Số lượng đóng gói' : 'Total Units'}
                </span>
                <span className="font-headline text-headline-md text-on-surface">
                  {totalUnits.toLocaleString()}
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant truncate">
                  {selectedPkg.unitLabel[lang]}
                </span>
              </div>
            </div>

            <div className="md:col-span-3 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', {
                    packaging: selectedPkg.title.vi,
                    port: `${containerCount} x ${containerType} FCL (${totalMt} MT)`,
                    scrollToId: 'rfq-form',
                  })
                }
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{lang === 'vi' ? 'Chuyển sang báo giá' : 'Send to RFQ'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
