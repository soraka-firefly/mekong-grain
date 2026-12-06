import { useState, useEffect, type FormEvent } from 'react';
import { Sprout, ArrowRight, CheckCircle2 } from 'lucide-react';
import { OFFICES, SEAPORT_DISTANCES, RICE_VARIETIES, type Language, type PageRoute } from '../data/mekongData';

interface FooterProps {
  currentPage: PageRoute;
  lang: Language;
  prefilledVariety?: string;
  onNavigate: (page: PageRoute, options?: { variety?: string; scrollToId?: string }) => void;
  onRfqCreated?: (summary: { id: string; company: string; variety: string; port: string }) => void;
}

export function Footer({
  currentPage,
  lang,
  prefilledVariety,
  onNavigate,
  onRfqCreated,
}: FooterProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [variety, setVariety] = useState(prefilledVariety || 'ST25');
  const [port, setPort] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledVariety) {
      setVariety(prefilledVariety);
    }
  }, [prefilledVariety]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!company.trim()) {
      setErrorMsg(lang === 'vi' ? 'Vui lòng nhập tên công ty.' : 'Please enter your company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(lang === 'vi' ? 'Vui lòng nhập email doanh nghiệp hợp lệ.' : 'Please enter a valid business email.');
      return;
    }
    const refId = `MG-2026-${Math.floor(100 + Math.random() * 899)}`;
    setSubmittedRef(refId);
    if (onRfqCreated) {
      onRfqCreated({
        id: refId,
        company: company.trim(),
        variety,
        port: port.trim() || 'FOB Cat Lai / Cai Mep',
      });
    }
  };

  const renderCtaCard = () => {
    if (currentPage === 'capabilities') {
      return {
        title: lang === 'vi' ? 'Tải hồ sơ năng lực & Chứng nhận' : 'Download Capability Profile & Certificates',
        desc:
          lang === 'vi'
            ? 'Cần bản sao chứng chỉ ISO 22000, BRCGS hoặc đặt lịch kiểm tra nhà máy trực tuyến? Đội ngũ xuất khẩu sẵn sàng hỗ trợ trong 24 giờ.'
            : 'Need copies of our ISO 22000 & BRCGS certificates or want to schedule a live mill audit? Our export team responds within 24 hours.',
        btn: lang === 'vi' ? 'Yêu cầu hồ sơ & mẫu thử' : 'Request Dossier & Sample',
      };
    }
    if (currentPage === 'varieties') {
      return {
        title: lang === 'vi' ? 'Đặt mẫu gạo đối chứng 1kg' : 'Order 1kg Reference Sample Kit',
        desc:
          lang === 'vi'
            ? 'Chọn tối đa 3 giống gạo để nhận bộ mẫu thử kiểm định trực tiếp qua DHL/FedEx cùng bảng báo giá FOB/CIF.'
            : 'Select up to 3 rice varieties for courier inspection via DHL/FedEx alongside our latest FOB/CIF export quotation.',
        btn: lang === 'vi' ? 'Đăng ký nhận mẫu thử' : 'Request Sample Kit',
      };
    }
    return {
      title: lang === 'vi' ? 'Tư vấn gia công thương hiệu riêng' : 'Private Label OEM Consultation',
      desc:
        lang === 'vi'
          ? 'Gửi quy cách bao bì mong muốn để nhận mockup thiết kế và báo giá OEM chi tiết trong 24 giờ.'
          : 'Share your preferred retail or bulk bag dimensions to receive packaging mockups and OEM pricing within 24 hours.',
      btn: lang === 'vi' ? 'Yêu cầu báo giá OEM' : 'Request OEM Quote',
    };
  };

  const ctaContent = renderCtaCard();

  return (
    <footer id="contact" className="bg-primary text-on-primary pt-section pb-gutter-xl no-print">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-DEFAULT bg-accent text-on-accent">
                <Sprout className="w-[22px] h-[22px]" aria-hidden="true" />
              </span>
              <span className="font-headline text-headline-md text-on-primary">MEKONG GRAIN</span>
            </div>
            <p className="font-body text-body-md text-on-primary/85 max-w-md text-pretty">
              {lang === 'vi'
                ? 'Đối tác xuất khẩu lúa gạo chiến lược từ Đồng bằng sông Cửu Long, cam kết chất lượng đồng nhất và giao hàng đúng lịch tàu.'
                : 'Strategic Vietnamese rice export partner from the Mekong Delta, committed to uniform grain quality and punctual vessel schedules.'}
            </p>
          </div>

          {currentPage !== 'contact' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg border-t border-on-primary/20 pt-gutter-lg">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-wider text-accent">
                  {lang === 'vi' ? 'Văn phòng đại diện' : 'Representative Offices'}
                </span>
                <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90">
                  {OFFICES.map((office) => (
                    <p key={office.city.en}>
                      <strong className="font-semibold text-on-primary">{office.city[lang]}:</strong>{' '}
                      {office.address[lang]}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-wider text-accent">
                  {lang === 'vi' ? 'Khoảng cách đến cảng biển' : 'Distance to Seaports'}
                </span>
                <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90 tabular-nums">
                  {SEAPORT_DISTANCES.map((portItem, idx) => (
                    <div
                      key={portItem.name.en}
                      className={`flex items-center justify-between gap-2 ${
                        idx < SEAPORT_DISTANCES.length - 1 ? 'border-b border-on-primary/15 pb-1.5' : ''
                      }`}
                    >
                      <span>{portItem.name[lang]}</span>
                      <span className="font-label text-label-lg text-accent">{portItem.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        {currentPage === 'home' ? (
          <div className="lg:col-span-6">
            <form
              id="sample-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg bg-surface p-gutter-xl text-on-surface flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-on-surface">
                  {lang === 'vi' ? 'Yêu cầu mẫu thử & Báo giá xuất khẩu' : 'Request Sample & Export Quote'}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {lang === 'vi'
                    ? 'Nhận mẫu gạo 1kg miễn phí qua DHL/FedEx và bảng giá FOB/CIF mới nhất.'
                    : 'Receive complimentary 1kg reference samples via DHL/FedEx and latest FOB/CIF rates.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {lang === 'vi' ? 'Tên công ty' : 'Company Name'}
                  </span>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Pacific Grain Imports"
                    className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {lang === 'vi' ? 'Email doanh nghiệp' : 'Business Email'}
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {lang === 'vi' ? 'Giống gạo quan tâm' : 'Rice Variety'}
                  </span>
                  <select
                    id="form-variety-select"
                    value={variety}
                    onChange={(e) => setVariety(e.target.value)}
                    className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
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
                    {lang === 'vi' ? 'Cảng đến (Port of Destination)' : 'Port of Destination'}
                  </span>
                  <input
                    type="text"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                    placeholder="Rotterdam / Los Angeles / Jebel Ali"
                    className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              {errorMsg && (
                <p className="font-body text-body-sm text-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {submittedRef && (
                  <span className="inline-flex items-center gap-2 font-body text-body-sm text-primary" role="status">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'vi'
                        ? `Đã ghi nhận yêu cầu (${submittedRef}). Phản hồi trong 24 giờ.`
                        : `Request logged (${submittedRef}). Export team replies within 24h.`}
                    </span>
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'vi' ? 'Gửi yêu cầu mẫu thử' : 'Request Free Sample'}</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        ) : currentPage === 'contact' ? (
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-wider text-accent">
                {lang === 'vi' ? 'Văn phòng đại diện' : 'Representative Offices'}
              </span>
              <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90">
                {OFFICES.map((office) => (
                  <p key={office.city.en}>
                    <strong className="font-semibold text-on-primary">{office.city[lang]}:</strong>{' '}
                    {office.address[lang]}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-wider text-accent">
                {lang === 'vi' ? 'Khoảng cách đến cảng biển' : 'Distance to Seaports'}
              </span>
              <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90 tabular-nums">
                {SEAPORT_DISTANCES.map((portItem, idx) => (
                  <div
                    key={portItem.name.en}
                    className={`flex items-center justify-between gap-2 ${
                      idx < SEAPORT_DISTANCES.length - 1 ? 'border-b border-on-primary/15 pb-1.5' : ''
                    }`}
                  >
                    <span>{portItem.name[lang]}</span>
                    <span className="font-label text-label-lg text-accent">{portItem.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-6">
            <div className="rounded-lg bg-surface p-gutter-xl text-on-surface flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-md text-on-surface">{ctaContent.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">{ctaContent.desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact', { scrollToId: 'rfq-form' });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{ctaContent.btn}</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin mt-gutter-xl pt-gutter-lg border-t border-on-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-primary/75">
        <span>© 2026 Mekong Grain Export Co., Ltd. All rights reserved.</span>
        <span>ISO 22000:2018 · HACCP · VietGAP Certified</span>
      </div>
    </footer>
  );
}
