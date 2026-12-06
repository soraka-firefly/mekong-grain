import { useState } from 'react';
import {
  Search,
  Warehouse,
  Globe,
  BadgeCheck,
  Download,
  ShoppingBag,
  Package,
  Truck,
  PenTool,
  ArrowRight,
} from 'lucide-react';
import {
  IMAGES,
  RICE_VARIETIES,
  PACKAGING_OPTIONS,
  type Language,
  type PageRoute,
  type RiceVariety,
  type VarietyId,
} from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';
import { MaritimeRouteMap } from '../components/MaritimeRouteMap';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { variety?: string; port?: string; packaging?: string; scrollToId?: string }) => void;
  onOpenSpecModal: (variety: RiceVariety) => void;
  onPrefillFooterVariety: (varietyCode: string) => void;
}

export function HomePage({
  lang,
  onNavigate,
  onOpenSpecModal,
  onPrefillFooterVariety,
}: HomePageProps) {
  const [activeTab, setActiveTab] = useState<VarietyId>('st25');
  const [searchQuery, setSearchQuery] = useState('');

  const activeVariety = RICE_VARIETIES.find((v) => v.id === activeTab) || RICE_VARIETIES[0];

  const jumpToVariety = (id: VarietyId) => {
    setActiveTab(id);
    const section = document.getElementById('varieties');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return;
    if (q.includes('jas') || q.includes('nhài') || q.includes('85')) {
      jumpToVariety('jasmine');
    } else if (q.includes('jap') || q.includes('nhật') || q.includes('sushi')) {
      jumpToVariety('japonica');
    } else if (q.includes('trắng') || q.includes('white') || q.includes('5%')) {
      jumpToVariety('whiterice');
    } else {
      jumpToVariety('st25');
    }
  };

  const renderPackagingIcon = (icon: string, highlight?: boolean) => {
    const colorClass = highlight ? 'text-accent' : 'text-primary';
    switch (icon) {
      case 'bag':
        return <ShoppingBag className={`w-[26px] h-[26px] ${colorClass}`} aria-hidden="true" />;
      case 'inventory':
        return <Package className={`w-[26px] h-[26px] ${colorClass}`} aria-hidden="true" />;
      case 'truck':
        return <Truck className={`w-[26px] h-[26px] ${colorClass}`} aria-hidden="true" />;
      default:
        return <PenTool className={`w-[26px] h-[26px] ${colorClass}`} aria-hidden="true" />;
    }
  };

  return (
    <main id="top" className="flex-1 flex flex-col gap-section pb-section">
      {/* Hero Banner Section */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin pt-gutter-lg">
        <div className="relative overflow-hidden rounded-lg min-h-[540px] md:min-h-[600px] flex items-center justify-center">
          <ResilientImage
            src={IMAGES.heroPaddy}
            alt={
              lang === 'vi'
                ? 'Cánh đồng lúa chín vàng Đồng bằng sông Cửu Long nhìn từ trên cao'
                : 'Aerial view of golden ripe rice paddy fields in the Mekong Delta, Vietnam'
            }
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-hero-scrim/70 via-hero-scrim/60 to-hero-scrim/85"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-4xl mx-auto px-gutter-lg py-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 font-label text-label-md text-on-accent uppercase tracking-wider">
              {lang === 'vi'
                ? 'Đồng bằng sông Cửu Long • Tiêu chuẩn Xuất khẩu'
                : 'Mekong Delta Origin • Export Grade'}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              {lang === 'vi'
                ? 'Tinh hoa hạt gạo Việt vươn tầm chuỗi cung ứng toàn cầu'
                : 'Refined Vietnamese Rice for Global Supply Chains'}
            </h1>

            <p className="font-body text-body-lg text-on-primary/90 max-w-2xl text-pretty">
              {lang === 'vi'
                ? 'Cung ứng trực tiếp từ vùng nguyên liệu liên kết chuẩn ISO 22000 với quy trình xay xát khép kín và vận chuyển quốc tế đúng hạn.'
                : 'Direct sourcing from ISO 22000 certified Mekong Delta farms with optical Sortex milling and punctual maritime logistics.'}
            </p>

            {/* Quick Search & Variety Filter Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearchSubmit(searchQuery);
              }}
              className="w-full max-w-2xl rounded-lg md:rounded-full bg-surface p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 border border-outline-variant mt-2"
            >
              <div className="relative flex-1 flex items-center">
                <Search
                  className="w-5 h-5 text-on-surface-variant absolute left-4 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-variety-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'vi'
                      ? 'Tìm nhanh giống gạo (ST25, Jasmine, Japonica...)'
                      : 'Quick search rice variety (ST25, Jasmine, Japonica...)'
                  }
                  aria-label={lang === 'vi' ? 'Tìm nhanh giống gạo' : 'Quick search rice variety'}
                  className="w-full rounded-full border-0 bg-transparent pl-11 pr-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5 px-1">
                {RICE_VARIETIES.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => jumpToVariety(v.id)}
                    className={`rounded-full px-3.5 py-2 font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === v.id
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {v.id === 'whiterice' ? (lang === 'vi' ? 'Gạo trắng' : 'White Rice') : v.tabLabel[lang]}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Company Capability Bento Grid */}
      <section
        id="capabilities"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Năng lực xuất khẩu' : 'Export Capabilities'}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              {lang === 'vi'
                ? 'Quy mô công nghiệp chuẩn hóa cho đối tác toàn cầu'
                : 'Industrial scale built for international buyers'}
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            {lang === 'vi'
              ? 'Hệ thống nhà máy tại Cần Thơ và Long An đảm bảo nguồn cung ổn định quanh năm với truy xuất nguồn gốc từng lô hàng.'
              : 'Milling complexes in Can Tho and Long An guarantee year-round supply stability and lot-level traceability.'}
          </p>
        </div>

        {/* 5-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Bento Card 1: 50,000+ Tons/Year */}
          <article className="md:col-span-5 flex flex-col justify-between gap-gutter-lg rounded-lg bg-surface-container p-gutter-xl border border-outline-variant">
            <header className="flex items-center justify-between gap-4">
              <span className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                {lang === 'vi' ? 'Sản lượng xuất khẩu' : 'Annual Capacity'}
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface border border-outline-variant text-primary">
                <Warehouse className="w-5 h-5" aria-hidden="true" />
              </span>
            </header>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-display-md-mobile md:text-display-md text-on-surface tabular-nums">
                {lang === 'vi' ? 'Hơn 50.000' : '50,000+'}
              </h3>
              <p className="font-headline text-headline-sm text-primary">
                {lang === 'vi' ? 'tấn/năm' : 'metric tons/year'}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {lang === 'vi'
                  ? 'Công suất xay xát, tách màu quang học và đóng gói tự động liên tục 24/7.'
                  : 'Continuous 24/7 milling, optical color sorting, and automated export bagging.'}
              </p>
            </div>
          </article>

          {/* Bento Card 2: 40+ Countries */}
          <article className="md:col-span-4 flex flex-col justify-between gap-gutter-lg rounded-lg bg-surface-container p-gutter-xl border border-outline-variant">
            <header className="flex items-center justify-between gap-4">
              <span className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                {lang === 'vi' ? 'Mạng lưới thương mại' : 'Global Reach'}
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface border border-outline-variant text-primary">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </span>
            </header>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-display-md-mobile md:text-display-md text-on-surface tabular-nums">
                40+
              </h3>
              <p className="font-headline text-headline-sm text-primary">
                {lang === 'vi' ? 'quốc gia đối tác' : 'export countries'}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {lang === 'vi'
                  ? 'Xuất khẩu đều đặn sang EU, Hoa Kỳ, Nhật Bản, Trung Đông và Tây Phi.'
                  : 'Regular container and breakbulk shipments to EU, USA, Japan, Middle East, and West Africa.'}
              </p>
            </div>
          </article>

          {/* Bento Card 3: ISO 22000 Certification */}
          <article
            onClick={() => onNavigate('capabilities')}
            className="md:col-span-3 flex flex-col justify-between gap-gutter-lg rounded-lg bg-primary p-gutter-xl text-on-primary cursor-pointer hover:bg-primary-hover transition-colors duration-150"
          >
            <header className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-accent px-3 py-1 font-label text-label-md text-on-accent whitespace-nowrap">
                CERTIFIED
              </span>
              <BadgeCheck className="w-6 h-6 text-accent" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-headline-lg text-on-primary">
                {lang === 'vi' ? 'Chứng nhận ISO 22000' : 'ISO 22000 Certified'}
              </h3>
              <p className="font-body text-body-sm text-on-primary/85 text-pretty">
                {lang === 'vi'
                  ? 'Đạt chuẩn HACCP, BRCGS, FDA Hoa Kỳ và kiểm nghiệm dư lượng EU MRLs.'
                  : 'Compliant with HACCP, BRCGS, US FDA registration, and strict EU MRLs residue limits.'}
              </p>
            </div>
          </article>

          {/* Bento Card 4: Global Shipping Routes Map */}
          <article className="md:col-span-7 flex flex-col justify-between gap-gutter-md rounded-lg bg-surface-container p-gutter-xl border border-outline-variant overflow-hidden">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {lang === 'vi' ? 'Logistics hàng hải' : 'Maritime Logistics'}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {lang === 'vi'
                    ? 'Tuyến vận chuyển toàn cầu từ Cảng Cát Lái & Cái Mép'
                    : 'Global Shipping Routes from Cat Lai & Cai Mep Ports'}
                </h3>
              </div>
              <span className="rounded-full bg-accent-container px-3.5 py-1.5 font-label text-label-md text-on-accent-container whitespace-nowrap">
                FOB / CIF / CFR
              </span>
            </header>

            <MaritimeRouteMap
              lang={lang}
              onSelectPortForQuote={(portName) =>
                onNavigate('contact', { port: portName, scrollToId: 'rfq-form' })
              }
            />
          </article>

          {/* Bento Card 5: Editorial Grain Craftsmanship Photo */}
          <article className="md:col-span-5 flex flex-col justify-between gap-gutter-md rounded-lg bg-surface p-gutter-xl border border-outline-variant">
            <div className="overflow-hidden rounded-md h-48">
              <ResilientImage
                src={IMAGES.st25Editorial}
                alt={lang === 'vi' ? 'Hạt gạo thơm ST25 tuyển chọn' : 'Selected ST25 fragrant rice grains'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md uppercase tracking-wider text-primary">
                  {lang === 'vi' ? 'Vùng nguyên liệu' : 'Sourcing Region'}
                </span>
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                  12.500 ha
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">
                {lang === 'vi'
                  ? 'Canh tác lúa tôm & kiểm soát dư lượng từ đồng ruộng'
                  : 'Rice-shrimp rotational farming & field-to-port traceability'}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {lang === 'vi'
                  ? 'Liên kết trực tiếp với hợp tác xã tại Sóc Trăng, An Giang và Đồng Tháp, đảm bảo độ thuần chủng hạt giống trên 98%.'
                  : 'Direct contracts with cooperatives in Soc Trang, An Giang, and Dong Thap, ensuring >98% varietal purity.'}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Tabbed Product Catalog */}
      <section
        id="varieties"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Danh mục sản phẩm' : 'Product Catalog'}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              {lang === 'vi'
                ? 'Thông số kỹ thuật các giống gạo xuất khẩu chủ lực'
                : 'Technical specifications for core export varieties'}
            </h2>
          </div>

          <a
            href="#/varieties"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('varieties');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0"
          >
            <span>{lang === 'vi' ? 'Xem bảng đối chiếu Lab Matrix' : 'View Full Lab Spec Matrix'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Danh mục giống gạo' : 'Rice variety catalog'}
            className="inline-flex flex-wrap items-center gap-2 rounded-full bg-surface-container p-1.5 border border-outline-variant w-fit"
          >
            {RICE_VARIETIES.map((v) => {
              const isSelected = activeTab === v.id;
              return (
                <button
                  key={v.id}
                  role="tab"
                  type="button"
                  id={`tab-${v.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${v.id}`}
                  onClick={() => setActiveTab(v.id)}
                  className={`rounded-full px-5 py-2.5 font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface'
                  }`}
                >
                  {v.tabLabel[lang]}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeVariety.id}`}
            aria-labelledby={`tab-${activeVariety.id}`}
            className="rounded-lg bg-surface-container p-gutter-xl border border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent px-3 py-1 font-label text-label-md text-on-accent whitespace-nowrap">
                  {activeVariety.categoryBadge[lang]}
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  {activeVariety.originBadge[lang]}
                </span>
              </div>

              <h3 className="font-headline text-headline-lg text-on-surface">
                {activeVariety.name[lang]}
              </h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {activeVariety.description[lang]}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenSpecModal(activeVariety)}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline cursor-pointer"
                >
                  <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'vi'
                      ? 'Tải xuống bảng thông số kỹ thuật (PDF)'
                      : 'Download Spec Sheet (PDF)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onPrefillFooterVariety(activeVariety.code);
                    const el = document.getElementById('sample-form');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  <span>{lang === 'vi' ? 'Chọn mẫu giống này' : 'Select for sample'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="rounded-md bg-surface p-gutter-lg border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Tỷ lệ gạo tấm' : 'Broken Rate'}
                </span>
                <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                  {activeVariety.brokenRate}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {activeVariety.brokenNote[lang]}
                </span>
              </div>

              <div className="rounded-md bg-surface p-gutter-lg border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Độ ẩm tối đa' : 'Max Moisture'}
                </span>
                <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                  {activeVariety.maxMoisture}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {activeVariety.moistureNote[lang]}
                </span>
              </div>

              <div className="rounded-md bg-surface p-gutter-lg border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Chiều dài hạt' : 'Grain Length'}
                </span>
                <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                  {activeVariety.grainLength}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {activeVariety.lengthNote[lang]}
                </span>
              </div>

              <div className="rounded-md bg-surface p-gutter-lg border border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">
                  {lang === 'vi' ? 'Độ thuần & Đánh bóng' : 'Purity & Polishing'}
                </span>
                <span className="font-display text-display-md-mobile text-on-surface tabular-nums">
                  {activeVariety.purity}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {activeVariety.purityNote[lang]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packaging & OEM Options */}
      <section
        id="packaging"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {lang === 'vi' ? 'Giải pháp đóng gói' : 'Packaging Options'}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              {lang === 'vi'
                ? 'Linh hoạt từ túi bán lẻ siêu thị đến bao container xuất khẩu'
                : 'Flexible formats from retail shelves to bulk containers'}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {lang === 'vi'
                ? 'Dây chuyền đóng gói tự động đáp ứng đa dạng quy cách từ 1kg đến 50kg và dịch vụ gia công thương hiệu riêng (Private Label OEM) trọn gói.'
                : 'Automated bagging lines supporting 1kg retail pouches up to 50kg jumbo sacks, backed by turnkey Private Label OEM printing.'}
            </p>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-lg border border-outline-variant h-64">
            <ResilientImage
              src={IMAGES.packagingOem}
              alt={
                lang === 'vi'
                  ? 'Mẫu bao bì túi bán lẻ 1kg và bao PP xuất khẩu 25kg'
                  : '1kg retail pouch and 25kg woven PP export rice bag'
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PACKAGING_OPTIONS.map((pkg) => (
            <article
              key={pkg.id}
              onClick={() => onNavigate('packaging')}
              className={`flex flex-col justify-between gap-gutter-md rounded-lg p-gutter-xl cursor-pointer transition-colors duration-150 ${
                pkg.highlight
                  ? 'bg-primary text-on-primary hover:bg-primary-hover'
                  : 'bg-surface-container border border-outline-variant hover:bg-surface-container-high'
              }`}
            >
              <header className="flex items-center justify-between gap-2">
                {renderPackagingIcon(pkg.icon, pkg.highlight)}
                <span
                  className={`rounded-full px-3 py-1 font-label text-label-md whitespace-nowrap ${
                    pkg.highlight
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface text-on-surface border border-outline-variant'
                  }`}
                >
                  {pkg.badge}
                </span>
              </header>
              <div className="flex flex-col gap-2">
                <h3
                  className={`font-headline text-headline-sm ${
                    pkg.highlight ? 'text-on-primary' : 'text-on-surface'
                  }`}
                >
                  {pkg.title[lang]}
                </h3>
                <p
                  className={`font-body text-body-sm text-pretty ${
                    pkg.highlight ? 'text-on-primary/85' : 'text-on-surface-variant'
                  }`}
                >
                  {pkg.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
