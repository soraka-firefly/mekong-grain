import { useState, useEffect, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RICE_VARIETIES, PACKAGING_OPTIONS, type Language } from '../data/mekongData';

interface RequestSamplePageProps {
  lang: Language;
  initialVariety?: string;
  initialPackaging?: string;
  initialPort?: string;
  onRfqCreated?: (summary: { id: string; company: string; variety: string; port: string }) => void;
}

export function RequestSamplePage({
  lang,
  initialVariety,
  initialPackaging,
  initialPort,
  onRfqCreated,
}: RequestSamplePageProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [variety, setVariety] = useState(initialVariety || RICE_VARIETIES[0].code);
  const [incoterms, setIncoterms] = useState('FOB Cảng Cát Lái / Cái Mép');
  const [packaging, setPackaging] = useState(initialPackaging || PACKAGING_OPTIONS[0].title.vi);
  const [portVolume, setPortVolume] = useState(initialPort || '');
  const [sampleKit, setSampleKit] = useState<string[]>([initialVariety || 'ST25']);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialVariety) {
      setVariety(initialVariety);
      setSampleKit((prev) => (prev.includes(initialVariety) ? prev : [initialVariety, ...prev].slice(0, 3)));
    }
  }, [initialVariety]);

  useEffect(() => {
    if (initialPackaging) {
      setPackaging(initialPackaging);
    }
  }, [initialPackaging]);

  useEffect(() => {
    if (initialPort) {
      setPortVolume(initialPort);
    }
  }, [initialPort]);

  const toggleSampleVariety = (code: string) => {
    setSampleKit((prev) => {
      if (prev.includes(code)) {
        return prev.filter((item) => item !== code);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), code];
      }
      return [...prev, code];
    });
  };

  const handleRfqSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!company.trim()) {
      setErrorMsg(lang === 'vi' ? 'Vui lòng nhập tên công ty nhập khẩu.' : 'Please enter your importing company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(lang === 'vi' ? 'Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.' : 'Please enter a valid work email address.');
      return;
    }
    const code = `MG-2026-${Math.floor(100 + Math.random() * 899)}`;
    setSubmittedCode(code);
    if (onRfqCreated) {
      onRfqCreated({
        id: code,
        company: company.trim(),
        variety,
        port: portVolume.trim() || incoterms,
      });
    }
  };

  const checklistItems = [
    {
      vi: 'Bill of Lading (B/L) & Commercial Invoice',
      en: 'Bill of Lading (B/L) & Commercial Invoice',
    },
    {
      vi: 'Certificate of Origin (C/O Form E, EUR.1, EVFTA)',
      en: 'Certificate of Origin (C/O Form E, EUR.1, EVFTA)',
    },
    {
      vi: 'Phytosanitary & Fumigation Certificate',
      en: 'Phytosanitary & Fumigation Certificate',
    },
    {
      vi: 'SGS / Vinacontrol Weight & Quality Certificate',
      en: 'SGS / Vinacontrol Weight & Quality Certificate',
    },
  ];

  return (
    <main className="flex-1 flex flex-col gap-section py-gutter-xl pb-section">
      {/* Page Header */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md">
        <span className="font-label text-label-md uppercase tracking-wider text-primary">
          {lang === 'vi' ? 'Kết nối giao thương B2B' : 'B2B Export Desk'}
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance max-w-3xl">
          {lang === 'vi'
            ? 'Đăng ký nhận bộ mẫu gạo 1kg & Báo giá xuất khẩu'
            : 'Request 1kg Reference Samples & Export Quotation'}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-2xl">
          {lang === 'vi'
            ? 'Gửi thông tin lô hàng dự kiến để nhận báo giá FOB Cảng Cát Lái / Cái Mép hoặc CIF đến cảng đích kèm bộ mẫu đối chứng qua chuyển phát nhanh quốc tế.'
            : 'Submit your shipment requirements to receive FOB Cat Lai / Cai Mep or CIF destination pricing with couriered 1kg reference bags.'}
        </p>
      </section>

      {/* 2-Column RFQ Form + Export Documentation Bento */}
      <section
        id="rfq-form"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Left: Detailed Sample & RFQ Form */}
        <form
          onSubmit={handleRfqSubmit}
          noValidate
          className="lg:col-span-7 rounded-lg bg-surface-container p-gutter-xl border border-outline-variant flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-on-surface">
              {lang === 'vi' ? 'Thông tin yêu cầu báo giá (RFQ)' : 'Request for Quotation (RFQ)'}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {lang === 'vi'
                ? 'Phản hồi chính thức trong vòng 24 giờ làm việc.'
                : 'Formal quotation dispatched within 24 business hours.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Tên công ty nhập khẩu' : 'Importing Company Name'}
              </span>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="EuroGrain Trading GmbH"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Email công việc' : 'Work Email'}
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="buyer@eurograin.de"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Giống gạo chính' : 'Primary Rice Variety'}
              </span>
              <select
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {RICE_VARIETIES.map((v) => (
                  <option key={v.id} value={v.code}>
                    {v.name[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Điều kiện giao hàng (Incoterms)' : 'Delivery Terms (Incoterms)'}
              </span>
              <select
                value={incoterms}
                onChange={(e) => setIncoterms(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="FOB Cảng Cát Lái / Cái Mép">
                  {lang === 'vi' ? 'FOB Cảng Cát Lái / Cái Mép' : 'FOB Cat Lai / Cai Mep Port'}
                </option>
                <option value="CIF Cảng đích">
                  {lang === 'vi' ? 'CIF Cảng đích' : 'CIF Destination Port'}
                </option>
                <option value="CFR Cảng đích">
                  {lang === 'vi' ? 'CFR Cảng đích' : 'CFR Destination Port'}
                </option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Quy cách đóng gói' : 'Packaging Format'}
              </span>
              <select
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {PACKAGING_OPTIONS.map((p) => (
                  <option key={p.id} value={p.title.vi}>
                    {p.title[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                {lang === 'vi' ? 'Cảng đến & Sản lượng dự kiến' : 'Destination Port & Est. Volume'}
              </span>
              <input
                type="text"
                value={portVolume}
                onChange={(e) => setPortVolume(e.target.value)}
                placeholder="Rotterdam — 2 x 20ft FCL"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          {/* 1kg Sample Kit Multi-selector (up to 3) */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">
              {lang === 'vi'
                ? 'Chọn tối đa 3 mẫu gạo 1kg gửi kèm qua DHL/FedEx'
                : 'Select up to 3 complimentary 1kg sample pouches (DHL/FedEx)'}
            </span>
            <div className="flex flex-wrap gap-2">
              {RICE_VARIETIES.map((v) => {
                const isChecked = sampleKit.includes(v.code);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => toggleSampleVariety(v.code)}
                    aria-pressed={isChecked}
                    className={`rounded-full px-3.5 py-1.5 font-label text-label-md border transition-colors cursor-pointer whitespace-nowrap ${
                      isChecked
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface text-on-surface border-outline-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {v.tabLabel[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <p className="font-body text-body-sm text-error" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {submittedCode && (
              <span className="inline-flex items-center gap-2 font-body text-body-sm text-primary" role="status">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'vi'
                    ? `Đã tiếp nhận yêu cầu mẫu thử & báo giá. Mã hồ sơ: ${submittedCode}.`
                    : `Sample & RFQ request received. Reference ID: ${submittedCode}.`}
                </span>
              </span>
            )}
            <button
              type="submit"
              className="ml-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'vi' ? 'Gửi yêu cầu báo giá' : 'Submit RFQ & Sample Request'}</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Right: Export Documentation Checklist */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="rounded-lg bg-primary p-gutter-xl text-on-primary flex flex-col gap-gutter-md">
            <span className="rounded-full bg-accent px-3 py-1 font-label text-label-md text-on-accent w-fit whitespace-nowrap">
              {lang === 'vi' ? 'Bộ chứng từ xuất khẩu' : 'Export Documentation Kit'}
            </span>
            <h3 className="font-headline text-headline-md text-on-primary">
              {lang === 'vi'
                ? 'Hồ sơ thông quan đầy đủ cho mọi thị trường'
                : 'Complete customs clearance dossier for every port'}
            </h3>
            <ul className="flex flex-col gap-3 font-body text-body-sm text-on-primary/90">
              {checklistItems.map((item) => (
                <li key={item.en} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-[18px] h-[18px] text-accent shrink-0" aria-hidden="true" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </article>
        </aside>
      </section>
    </main>
  );
}
