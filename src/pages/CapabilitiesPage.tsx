import { useState } from 'react';
import {
  Tractor,
  Thermometer,
  Factory,
  ClipboardCheck,
  BadgeCheck,
  ShieldCheck,
  Leaf,
  ArrowRight,
} from 'lucide-react';
import {
  IMAGES,
  MILLING_STEPS,
  CERTIFICATIONS,
  type Language,
  type PageRoute,
} from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface CapabilitiesPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { scrollToId?: string }) => void;
}

export function CapabilitiesPage({ lang, onNavigate }: CapabilitiesPageProps) {
  const [selectedStepId, setSelectedStepId] = useState<string>(MILLING_STEPS[0].id);
  const [selectedCertId, setSelectedCertId] = useState<string>(CERTIFICATIONS[0].id);

  const activeStep = MILLING_STEPS.find((s) => s.id === selectedStepId) || MILLING_STEPS[0];
  const activeCert = CERTIFICATIONS.find((c) => c.id === selectedCertId) || CERTIFICATIONS[0];

  const renderStepIcon = (icon: string, highlight?: boolean) => {
    const colorClass = highlight ? 'text-accent' : 'text-primary';
    switch (icon) {
      case 'tractor':
        return <Tractor className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
      case 'thermometer':
        return <Thermometer className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
      case 'factory':
        return <Factory className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
      default:
        return <ClipboardCheck className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
    }
  };

  const renderCertIcon = (icon: string) => {
    switch (icon) {
      case 'verified':
        return <BadgeCheck className="w-6 h-6 text-primary" aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck className="w-6 h-6 text-primary" aria-hidden="true" />;
      default:
        return <Leaf className="w-6 h-6 text-primary" aria-hidden="true" />;
    }
  };

  return (
    <main className="flex-1 flex flex-col gap-section py-gutter-xl pb-section">
      {/* Page Header & Facility Showcase */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Năng lực sản xuất & Chất lượng' : 'Production Capabilities & Quality'}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              {lang === 'vi'
                ? 'Chuỗi giá trị khép kín từ cánh đồng phù sa đến cảng biển quốc tế'
                : 'Closed-loop value chain from alluvial Mekong paddies to global ports'}
            </h1>
          </div>
          <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant text-pretty">
            {lang === 'vi'
              ? 'Hai tổ hợp nhà máy tại Cần Thơ và Long An vận hành dây chuyền tách màu quang học Bühler, đảm bảo công suất 50.000+ tấn/năm và tuân thủ nghiêm ngặt tiêu chuẩn dư lượng EU MRLs.'
              : 'Two automated milling complexes in Can Tho and Long An operate Bühler optical sorting lines with 50,000+ MT annual output under strict EU MRL compliance.'}
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-outline-variant h-80 md:h-[420px]">
          <ResilientImage
            src={IMAGES.millingFacility}
            alt={
              lang === 'vi'
                ? 'Nhà máy xay xát và tách màu tự động Mekong Grain'
                : 'Mekong Grain automated milling and optical sorting facility'
            }
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Step Traceability & Milling Process Bento Grid */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {lang === 'vi' ? 'Quy trình kiểm soát' : 'Quality Control Pipeline'}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">
            {lang === 'vi'
              ? '4 bước chuẩn hóa chất lượng cho từng lô hàng xuất khẩu'
              : '4-stage standardized verification for every export lot'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {MILLING_STEPS.map((step) => {
            const isSelected = selectedStepId === step.id;
            return (
              <article
                key={step.id}
                onClick={() => setSelectedStepId(step.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStepId(step.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between gap-gutter-md rounded-lg p-gutter-xl cursor-pointer transition-colors duration-150 ${
                  step.highlight
                    ? 'bg-primary text-on-primary'
                    : isSelected
                      ? 'bg-surface-container-high border border-primary'
                      : 'bg-surface-container border border-outline-variant hover:bg-surface-container-high'
                }`}
              >
                <header className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 font-label text-label-md tabular-nums whitespace-nowrap ${
                      step.highlight
                        ? 'bg-accent text-on-accent'
                        : 'bg-surface text-primary border border-outline-variant'
                    }`}
                  >
                    {step.stepLabel[lang]}
                  </span>
                  {renderStepIcon(step.icon, step.highlight)}
                </header>
                <div className="flex flex-col gap-2">
                  <h3
                    className={`font-headline text-headline-sm ${
                      step.highlight ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {step.title[lang]}
                  </h3>
                  <p
                    className={`font-body text-body-sm text-pretty ${
                      step.highlight ? 'text-on-primary/85' : 'text-on-surface-variant'
                    }`}
                  >
                    {step.summary[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Step Technical Inspection Panel */}
        <div className="rounded-lg bg-surface border border-outline-variant p-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {activeStep.stepLabel[lang]} · {lang === 'vi' ? 'Thiết bị & Công nghệ' : 'Equipment & Technology'}
            </span>
            <p className="font-body text-body-sm text-on-surface">{activeStep.equipment[lang]}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Ngưỡng kiểm soát' : 'Control Threshold'}
            </span>
            <p className="font-body text-body-sm text-on-surface tabular-nums">{activeStep.threshold[lang]}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Hồ sơ truy xuất' : 'Traceability Record'}
            </span>
            <p className="font-body text-body-sm text-on-surface">{activeStep.recordType[lang]}</p>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance Bento */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {lang === 'vi' ? 'Chứng nhận quốc tế' : 'International Certifications'}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">
            {lang === 'vi'
              ? 'Đáp ứng hàng rào kỹ thuật tại hơn 40 quốc gia'
              : 'Meeting technical import barriers across 40+ countries'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CERTIFICATIONS.map((cert) => {
            const isSelected = selectedCertId === cert.id;
            return (
              <article
                key={cert.id}
                onClick={() => setSelectedCertId(cert.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCertId(cert.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-lg bg-surface p-gutter-xl border flex flex-col justify-between gap-gutter-md cursor-pointer transition-colors duration-150 ${
                  isSelected
                    ? 'border-primary bg-surface-container-low'
                    : 'border-outline-variant hover:bg-surface-container-low'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-accent-container px-3 py-1 font-label text-label-md text-on-accent-container whitespace-nowrap">
                    {cert.badge[lang]}
                  </span>
                  {renderCertIcon(cert.icon)}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-md text-on-surface">{cert.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {cert.description[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Certification Audit Summary */}
        <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 font-label text-label-md text-primary">
              <span>{activeCert.title}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCert.auditor}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {lang === 'vi' ? 'Hiệu lực đến' : 'Valid through'} {activeCert.validThrough}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              {lang === 'vi' ? 'Phạm vi chứng nhận:' : 'Certified Scope:'} {activeCert.scope[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', { scrollToId: 'rfq-form' })}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{lang === 'vi' ? 'Yêu cầu bản sao chứng chỉ' : 'Request Certificate Copy'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
