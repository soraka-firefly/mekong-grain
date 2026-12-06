export type Language = 'vi' | 'en';
export type PageRoute = 'home' | 'capabilities' | 'varieties' | 'packaging' | 'contact';
export type VarietyId = 'st25' | 'jasmine' | 'japonica' | 'whiterice';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface RiceVariety {
  id: VarietyId;
  code: string;
  hsCode: string;
  tabLabel: LocalizedText;
  name: LocalizedText;
  categoryBadge: LocalizedText;
  originBadge: LocalizedText;
  shortOriginSpec: LocalizedText;
  description: LocalizedText;
  cookingProfile: LocalizedText;
  brokenRate: string;
  brokenNote: LocalizedText;
  maxMoisture: string;
  moistureNote: LocalizedText;
  grainLength: string;
  lengthNote: LocalizedText;
  purity: string;
  purityNote: LocalizedText;
  moq: string;
  fobEstimate: string;
  amyloseContent: string;
  cropSchedule: LocalizedText;
}

export interface MaritimePort {
  id: string;
  name: string;
  region: LocalizedText;
  coords: { x: number; y: number };
  labelPos: { x: number; y: number };
  pathD: string;
  secondaryPathD?: string;
  dashed?: boolean;
  transitDays: LocalizedText;
  incoterms: string;
  frequency: LocalizedText;
  originPort: LocalizedText;
}

export interface MillingStep {
  id: string;
  stepLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlight?: boolean;
  icon: 'tractor' | 'thermometer' | 'factory' | 'clipboard';
  equipment: LocalizedText;
  threshold: LocalizedText;
  recordType: LocalizedText;
}

export interface CertificationItem {
  id: string;
  badge: LocalizedText;
  title: string;
  description: LocalizedText;
  auditor: string;
  scope: LocalizedText;
  validThrough: string;
  icon: 'verified' | 'shield' | 'eco';
}

export interface PackagingOption {
  id: string;
  title: LocalizedText;
  badge: string;
  material: string;
  description: LocalizedText;
  mtPer20ft: number;
  mtPer40ft: number;
  unitsPer20ft: number;
  unitsPer40ft: number;
  unitLabel: LocalizedText;
  loadingNote20ft: LocalizedText;
  leadTimeDays: number;
  highlight?: boolean;
  icon: 'bag' | 'inventory' | 'truck' | 'oem';
}

export const IMAGES = {
  heroPaddy: '/src/assets/images/hero_golden_paddy_1796586521236.jpg',
  st25Editorial: '/src/assets/images/rice_st25_editorial_1796586521692.jpg',
  packagingOem: '/src/assets/images/packaging_retail_oem_1796586521984.jpg',
  varietiesTrio: '/src/assets/images/rice_varieties_trio_1796586522221.jpg',
  millingFacility: '/src/assets/images/milling_facility_1796586524041.jpg',
} as const;

export const RICE_VARIETIES: RiceVariety[] = [
  {
    id: 'st25',
    code: 'ST25',
    hsCode: '1006.30.30',
    tabLabel: { vi: 'Gạo ST25', en: 'ST25 Rice' },
    name: { vi: 'Gạo Thơm ST25 Thượng Hạng', en: 'Premium Fragrant ST25 Rice' },
    categoryBadge: { vi: 'Premium Fragrant', en: 'Premium Fragrant' },
    originBadge: { vi: 'Sóc Trăng Origin', en: 'Soc Trang Origin' },
    shortOriginSpec: { vi: 'Sóc Trăng • Double Silky', en: 'Soc Trang • Double Silky' },
    description: {
      vi: 'Hạt gạo thon dài, trắng trong không bạc bụng, mang hương thơm lá dứa tự nhiên hòa quyện cốm non. Khi nấu cho cơm dẻo mềm, vị ngọt thanh và giữ độ tơi ngay cả khi để nguội.',
      en: 'Slender, translucent grains with zero chalkiness and a signature natural pandan and young rice aroma. Cooks to a soft, springy, subtly sweet texture that remains tender even when cooled.',
    },
    cookingProfile: {
      vi: 'Tỷ lệ nước 1 : 1.1 · Cơm dẻo mềm, thơm lá dứa tự nhiên',
      en: 'Water ratio 1 : 1.1 · Soft tender texture with natural pandan aroma',
    },
    brokenRate: '≤ 5.0%',
    brokenNote: { vi: 'Tiêu chuẩn Grade A', en: 'Grade A Export Standard' },
    maxMoisture: '14.0%',
    moistureNote: { vi: 'Bảo quản container lạnh/thường', en: 'Dry or reefer container safe' },
    grainLength: '7.2 mm',
    lengthNote: { vi: 'Hạt dài đồng nhất', en: 'Uniform extra-long grain' },
    purity: '98.5%',
    purityNote: { vi: 'Double Silky Sortex', en: 'Double Silky Sortex' },
    moq: '1 x 20ft FCL',
    fobEstimate: '$760 – $820 / MT',
    amyloseContent: '15.5% – 16.5%',
    cropSchedule: { vi: 'Thu hoạch quanh năm · Chính vụ Đông Xuân & Thu Đông', en: 'Year-round harvest · Peak Winter-Spring & Autumn-Winter' },
  },
  {
    id: 'jasmine',
    code: 'Jasmine 85',
    hsCode: '1006.30.40',
    tabLabel: { vi: 'Jasmine 85', en: 'Jasmine 85' },
    name: { vi: 'Gạo Thơm Jasmine 85 Xuất Khẩu', en: 'Export Fragrant Jasmine 85' },
    categoryBadge: { vi: 'Aromatic Long Grain', en: 'Aromatic Long Grain' },
    originBadge: { vi: 'An Giang Origin', en: 'An Giang Origin' },
    shortOriginSpec: { vi: 'An Giang • Silky Polished', en: 'An Giang • Silky Polished' },
    description: {
      vi: 'Dòng gạo thơm phổ biến hàng đầu tại thị trường Hoa Kỳ, Philippines và Tây Phi. Hạt dài, trắng bóng, hương hoa nhài dịu nhẹ và độ dẻo cân bằng cho ẩm thực Á – Âu.',
      en: 'Flagship aromatic export grade across the US, Philippines, and West Africa. Long, glossy white grains with delicate jasmine fragrance and balanced tenderness for Asian and international cuisine.',
    },
    cookingProfile: {
      vi: 'Tỷ lệ nước 1 : 1.2 · Cơm mềm tơi, hương hoa nhài nhẹ',
      en: 'Water ratio 1 : 1.2 · Fluffy yet tender with subtle floral aroma',
    },
    brokenRate: '5.0%',
    brokenNote: { vi: 'Tùy chọn 5% hoặc 100% nguyên hạt', en: '5% broken or 100% whole grain' },
    maxMoisture: '14.5%',
    moistureNote: { vi: 'Kiểm định SGS tại cảng xếp', en: 'SGS inspected at loading port' },
    grainLength: '6.8 mm',
    lengthNote: { vi: 'Hạt thon đều', en: 'Consistent slender kernel' },
    purity: '95.0%',
    purityNote: { vi: 'Silky Polished', en: 'Silky Polished' },
    moq: '1 x 20ft FCL',
    fobEstimate: '$610 – $655 / MT',
    amyloseContent: '16.5% – 18.0%',
    cropSchedule: { vi: '2 vụ lớn/năm · Giao hàng ổn định hàng tuần', en: '2 major crops/year · Weekly vessel departures' },
  },
  {
    id: 'japonica',
    code: 'Japonica',
    hsCode: '1006.30.91',
    tabLabel: { vi: 'Japonica', en: 'Japonica' },
    name: { vi: 'Gạo Nhật Japonica Hạt Tròn', en: 'Short-Grain Japonica Sushi Rice' },
    categoryBadge: { vi: 'Short-Grain Sushi', en: 'Short-Grain Sushi' },
    originBadge: { vi: 'Đồng Tháp Origin', en: 'Dong Thap Origin' },
    shortOriginSpec: { vi: 'Đồng Tháp • Water-Polished', en: 'Dong Thap • Water-Polished' },
    description: {
      vi: 'Giống gạo hạt tròn mẩy, hàm lượng amylopectin cao tạo độ kết dính lý tưởng cho sushi, bento và chuỗi nhà hàng Nhật Bản tại Châu Âu và Trung Đông.',
      en: 'Plump short-grain kernels rich in amylopectin, engineered for authentic sushi, bento, and Japanese foodservice chains across Europe and the Middle East.',
    },
    cookingProfile: {
      vi: 'Tỷ lệ nước 1 : 1.15 · Độ kết dính cao, hạt cơm bóng mẩy',
      en: 'Water ratio 1 : 1.15 · High stickiness and glossy pearl finish',
    },
    brokenRate: '≤ 3.0%',
    brokenNote: { vi: 'Tách màu 3 lần', en: 'Triple optical Sortex' },
    maxMoisture: '14.0%',
    moistureNote: { vi: 'Chuẩn đóng túi chân không', en: 'Vacuum-pouch grade moisture' },
    grainLength: '5.1 mm',
    lengthNote: { vi: 'Hạt tròn ngắn', en: 'Plump short-grain pearl' },
    purity: '99.0%',
    purityNote: { vi: 'Water-Polished', en: 'Water-Polished' },
    moq: '1 x 20ft FCL',
    fobEstimate: '$690 – $745 / MT',
    amyloseContent: '14.0% – 15.5%',
    cropSchedule: { vi: 'Vùng chuyên canh Đồng Tháp · Sẵn kho lạnh 15°C', en: 'Dedicated Dong Thap farms · 15°C cold silo reserve' },
  },
  {
    id: 'whiterice',
    code: 'Gạo trắng 5% tấm',
    hsCode: '1006.30.99',
    tabLabel: { vi: 'Gạo trắng', en: 'White Rice' },
    name: { vi: 'Gạo Trắng Hạt Dài 5% Tấm', en: 'Long-Grain White Rice 5% Broken' },
    categoryBadge: { vi: 'Commercial Volume', en: 'Commercial Volume' },
    originBadge: { vi: 'Mekong Delta Blend', en: 'Mekong Delta Blend' },
    shortOriginSpec: { vi: 'Mekong Delta • Well-Milled', en: 'Mekong Delta • Well-Milled' },
    description: {
      vi: 'Nguồn cung số lượng lớn cho đối tác phân phối quốc gia, bếp ăn công nghiệp và kênh bán buôn với tỷ lệ tấm linh hoạt (5%, 10%, 15%) và giá FOB cạnh tranh.',
      en: 'High-volume supply for national importers, industrial catering, and wholesale trade with customizable broken grades (5%, 10%, 15%) and competitive FOB pricing.',
    },
    cookingProfile: {
      vi: 'Tỷ lệ nước 1 : 1.3 · Cơm ráo hạt, nở đều và tơi cơm',
      en: 'Water ratio 1 : 1.3 · Firm, separated grains with high volume yield',
    },
    brokenRate: '5% / 15%',
    brokenNote: { vi: 'Tùy chỉnh theo hợp đồng', en: 'Customizable per contract' },
    maxMoisture: '14.5%',
    moistureNote: { vi: 'Sấy tuần hoàn chuẩn xuất khẩu', en: 'Recirculation-dried for export' },
    grainLength: '6.4 mm',
    lengthNote: { vi: 'Hạt dài trắng đều', en: 'Uniform white long grain' },
    purity: '92.0%',
    purityNote: { vi: 'Well-milled Sortex', en: 'Well-milled Sortex' },
    moq: '2 x 20ft FCL',
    fobEstimate: '$545 – $585 / MT',
    amyloseContent: '22.0% – 24.5%',
    cropSchedule: { vi: 'Nguồn cung liên tục quanh năm · Sẵn sàng tàu rời', en: 'Continuous year-round supply · Breakbulk & FCL ready' },
  },
];

export const MARITIME_PORTS: MaritimePort[] = [
  {
    id: 'rotterdam',
    name: 'Rotterdam',
    region: { vi: 'Liên minh Châu Âu (EU)', en: 'European Union (EU)' },
    coords: { x: 395, y: 70 },
    labelPos: { x: 355, y: 60 },
    pathD: 'M585,155 Q490,70 395,70',
    transitDays: { vi: '26 – 30 ngày', en: '26 – 30 days' },
    incoterms: 'FOB / CIF / CFR',
    frequency: { vi: '3 chuyến tàu/tuần từ Cái Mép', en: '3 weekly sailings from Cai Mep' },
    originPort: { vi: 'Cảng Cái Mép – Thị Vải', en: 'Cai Mep – Thi Vai Deep-Sea Port' },
  },
  {
    id: 'dubai',
    name: 'Dubai',
    region: { vi: 'Trung Đông (GCC)', en: 'Middle East (GCC)' },
    coords: { x: 495, y: 125 },
    labelPos: { x: 485, y: 114 },
    pathD: 'M585,155 Q535,145 495,125',
    transitDays: { vi: '14 – 17 ngày', en: '14 – 17 days' },
    incoterms: 'FOB / CIF Jebel Ali',
    frequency: { vi: '4 chuyến tàu/tuần từ Cát Lái', en: '4 weekly sailings from Cat Lai' },
    originPort: { vi: 'Cảng Cát Lái (HCMC)', en: 'Cat Lai Terminal (HCMC)' },
  },
  {
    id: 'west-africa',
    name: 'West Africa',
    region: { vi: 'Dakar / Abidjan / Tema', en: 'Dakar / Abidjan / Tema' },
    coords: { x: 380, y: 155 },
    labelPos: { x: 330, y: 172 },
    pathD: 'M585,155 Q480,220 380,155',
    dashed: true,
    transitDays: { vi: '32 – 36 ngày', en: '32 – 36 days' },
    incoterms: 'CIF / CFR',
    frequency: { vi: '2 chuyến tàu/tuần (FCL & Breakbulk)', en: '2 weekly sailings (FCL & Breakbulk)' },
    originPort: { vi: 'Cảng Cát Lái / Cái Mép', en: 'Cat Lai / Cai Mep Port' },
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    region: { vi: 'Đông Á (Nhật Bản)', en: 'East Asia (Japan)' },
    coords: { x: 675, y: 95 },
    labelPos: { x: 645, y: 84 },
    pathD: 'M585,155 Q640,120 675,95',
    transitDays: { vi: '8 – 10 ngày', en: '8 – 10 days' },
    incoterms: 'FOB / CIF Tokyo & Yokohama',
    frequency: { vi: '5 chuyến tàu/tuần từ Cát Lái', en: '5 weekly sailings from Cat Lai' },
    originPort: { vi: 'Cảng Cát Lái (HCMC)', en: 'Cat Lai Terminal (HCMC)' },
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    region: { vi: 'Bờ Tây Hoa Kỳ', en: 'US West Coast' },
    coords: { x: 110, y: 98 },
    labelPos: { x: 72, y: 86 },
    pathD: 'M585,155 Q720,105 790,95',
    secondaryPathD: 'M10,95 Q65,95 110,98',
    dashed: true,
    transitDays: { vi: '19 – 22 ngày', en: '19 – 22 days' },
    incoterms: 'FOB / CIF / DDP LA',
    frequency: { vi: '3 chuyến tàu/tuần từ Cái Mép', en: '3 weekly sailings from Cai Mep' },
    originPort: { vi: 'Cảng Cái Mép – Thị Vải', en: 'Cai Mep Deep-Sea Terminal' },
  },
];

export const MILLING_STEPS: MillingStep[] = [
  {
    id: 'step-1',
    stepLabel: { vi: 'Bước 1', en: 'Step 01' },
    title: { vi: 'Vùng nguyên liệu 12.500 ha', en: '12,500 ha Contracted Farms' },
    summary: {
      vi: 'Bao tiêu trực tiếp lúa tươi từ hợp tác xã đạt chuẩn VietGAP tại Sóc Trăng, An Giang và Đồng Tháp.',
      en: 'Direct paddy procurement from VietGAP-certified cooperatives across Soc Trang, An Giang, and Dong Thap.',
    },
    icon: 'tractor',
    equipment: {
      vi: 'Nhật ký canh tác điện tử & kiểm tra nhanh thuốc BVTV tại ruộng',
      en: 'Digital farm logbooks & pre-harvest pesticide rapid residue screening',
    },
    threshold: { vi: 'Độ thuần giống > 98% · 0% dư lượng vượt ngưỡng EU MRLs', en: 'Seed purity > 98% · Zero EU MRL residue exceedances' },
    recordType: { vi: 'Mã vùng trồng (Farm Lot ID) & Phiếu nhập lúa tươi', en: 'Farm Lot Traceability ID & Raw Paddy Intake Record' },
  },
  {
    id: 'step-2',
    stepLabel: { vi: 'Bước 2', en: 'Step 02' },
    title: { vi: 'Sấy tuần hoàn giữ hương', en: 'Low-Temp Aroma Drying' },
    summary: {
      vi: 'Kiểm soát nhiệt độ thấp giúp ổn định độ ẩm ở mức 14.0% – 14.5%, giữ trọn hương thơm tự nhiên.',
      en: 'Gentle recirculating drying locks moisture at 14.0% – 14.5% while preserving natural volatile aromatics.',
    },
    icon: 'thermometer',
    equipment: {
      vi: 'Tháp sấy tuần hoàn nhiệt độ thấp 42°C công suất 600 tấn/ngày',
      en: '42°C low-temperature recirculating drying towers (600 MT/day)',
    },
    threshold: { vi: 'Độ ẩm xuất khẩu 14.0% – 14.5% · Tỷ lệ nứt gãy < 1.2%', en: 'Export moisture 14.0% – 14.5% · Thermal cracking < 1.2%' },
    recordType: { vi: 'Biểu đồ nhiệt độ sấy & Nhật ký silo lưu trữ 15°C', en: 'Thermal Drying Curve & 15°C Cold Silo Log' },
  },
  {
    id: 'step-3',
    stepLabel: { vi: 'Bước 3', en: 'Step 03' },
    title: { vi: 'Tách màu quang học 3 lần', en: 'Triple Optical Sortex' },
    summary: {
      vi: 'Loại bỏ hạt vàng, hạt bạc bụng và tạp chất bằng cảm biến laser độ chính xác 99.9%.',
      en: 'Removes discolored, chalky, and foreign kernels using high-speed laser & NIR optical sorters at 99.9% accuracy.',
    },
    icon: 'factory',
    equipment: {
      vi: 'Dây chuyền xay xát khép kín Bühler & máy tách màu quang học 3 tầng',
      en: 'Bühler closed-loop milling line & 3-stage optical color sorters',
    },
    threshold: { vi: 'Độ chính xác phân loại 99.9% · Đánh bóng Double Silky', en: '99.9% sorting precision · Double Silky water polishing' },
    recordType: { vi: 'Báo cáo kiểm tra mẫu phòng Lab nội bộ mỗi 30 phút', en: 'In-House Lab Sampling Report every 30 minutes' },
  },
  {
    id: 'step-4',
    stepLabel: { vi: 'Bước 4', en: 'Step 04' },
    title: { vi: 'Giám định SGS tại cảng', en: 'SGS Port Inspection' },
    summary: {
      vi: 'Mỗi lô hàng đều được cấp chứng thư trọng lượng, chất lượng và kiểm dịch thực vật độc lập.',
      en: 'Every export shipment receives independent weight, quality, fumigation, and phytosanitary certification.',
    },
    highlight: true,
    icon: 'clipboard',
    equipment: {
      vi: 'Giám định độc lập SGS / Vinacontrol tại cầu cảng & niêm phong container',
      en: 'Independent SGS / Vinacontrol dockside inspection & container sealing',
    },
    threshold: { vi: '100% lô hàng có chứng thư SGS & kiểm dịch thực vật hợp lệ', en: '100% shipment coverage with SGS & Phytosanitary certificates' },
    recordType: { vi: 'Bộ chứng từ B/L, C/O Form E / EUR.1, SGS Certificate', en: 'Full Export Dossier: B/L, C/O Form E / EUR.1, SGS Certificate' },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso',
    badge: { vi: 'An toàn thực phẩm', en: 'Food Safety' },
    title: 'ISO 22000:2018 & HACCP',
    description: {
      vi: 'Hệ thống quản lý an toàn thực phẩm toàn diện, đánh giá định kỳ hàng năm bởi tổ chức SGS Thụy Sĩ.',
      en: 'Comprehensive food safety management system audited annually by SGS Switzerland across both milling complexes.',
    },
    auditor: 'SGS Société Générale de Surveillance SA',
    scope: {
      vi: 'Xay xát, tách màu quang học, đánh bóng và đóng gói gạo xuất khẩu',
      en: 'Milling, optical sorting, polishing, and export packaging of rice',
    },
    validThrough: '12/2027',
    icon: 'verified',
  },
  {
    id: 'brcgs',
    badge: { vi: 'Thị trường EU & Hoa Kỳ', en: 'EU & US Retail' },
    title: 'BRCGS & US FDA',
    description: {
      vi: 'Đủ điều kiện thông quan trực tiếp vào hệ thống siêu thị Châu Âu và Hoa Kỳ với mã số FDA hợp lệ.',
      en: 'Qualified for direct customs clearance into European and US supermarket chains with active US FDA facility registration.',
    },
    auditor: 'BRCGS Global Standard (Grade AA) · US FDA Reg.',
    scope: {
      vi: 'Bao bì bán lẻ 1kg–5kg, gia công Private Label OEM & kiểm soát kim loại nặng',
      en: '1kg–5kg retail pouches, Private Label OEM & heavy metal screening',
    },
    validThrough: '09/2027',
    icon: 'shield',
  },
  {
    id: 'vietgap',
    badge: { vi: 'Nông nghiệp bền vững', en: 'Sustainable Farming' },
    title: 'VietGAP & Halal',
    description: {
      vi: 'Kiểm soát dư lượng thuốc bảo vệ thực vật dưới ngưỡng EU MRLs và chứng nhận Halal cho Trung Đông.',
      en: 'Pesticide residues controlled strictly below EU MRL thresholds, paired with Halal certification for GCC & Southeast Asia.',
    },
    auditor: 'VietGAP National Authority · JAKIM / Halal Vietnam',
    scope: {
      vi: '12.500 ha vùng liên kết lúa-tôm & dây chuyền đóng gói không nhiễm chéo',
      en: '12,500 ha rice-shrimp rotational farms & cross-contamination free lines',
    },
    validThrough: '06/2027',
    icon: 'eco',
  },
];

export const PACKAGING_OPTIONS: PackagingOption[] = [
  {
    id: 'retail-1kg',
    title: { vi: 'Túi bán lẻ 1kg', en: '1kg Retail Pouch' },
    badge: '1 kg',
    material: 'PA/PE',
    description: {
      vi: 'Túi PA/PE hút chân không hoặc túi đứng có khóa zip, sẵn sàng lên kệ siêu thị quốc tế.',
      en: 'Vacuum-sealed PA/PE pouches or stand-up zipper bags ready for international supermarket shelves.',
    },
    mtPer20ft: 22,
    mtPer40ft: 26,
    unitsPer20ft: 2200,
    unitsPer40ft: 2600,
    unitLabel: { vi: 'thùng carton (10 x 1kg)', en: 'cartons (10 x 1kg)' },
    loadingNote20ft: { vi: 'Đóng thùng carton 10x1kg / container 20ft', en: 'Packed 10x1kg master cartons / 20ft FCL' },
    leadTimeDays: 10,
    icon: 'bag',
  },
  {
    id: 'pp-25kg',
    title: { vi: 'Bao PP 25kg', en: '25kg PP Woven Bag' },
    badge: '25 kg',
    material: 'BOPP',
    description: {
      vi: 'Bao dệt PP cao cấp hoặc BOPP cán màng chống ẩm, tối ưu xếp dỡ container 20ft/40ft.',
      en: 'Heavy-duty PP woven or moisture-barrier laminated BOPP sacks engineered for optimal 20ft/40ft container loading.',
    },
    mtPer20ft: 25,
    mtPer40ft: 27,
    unitsPer20ft: 1000,
    unitsPer40ft: 1080,
    unitLabel: { vi: 'bao PP 25kg', en: '25kg PP bags' },
    loadingNote20ft: { vi: '1.000 bao / container 20ft chuẩn xếp tay', en: '1,000 bags / 20ft FCL floor-loaded' },
    leadTimeDays: 7,
    icon: 'inventory',
  },
  {
    id: 'jumbo-50kg',
    title: { vi: 'Bao Jumbo 50kg', en: '50kg Jumbo Bag' },
    badge: '50 kg',
    material: 'PP Woven',
    description: {
      vi: 'Bao tải trọng lớn chuyên dụng cho nhà nhập khẩu bán buôn, chế biến thực phẩm và dự trữ.',
      en: 'High-capacity export sacks tailored for wholesale importers, food processors, and institutional reserves.',
    },
    mtPer20ft: 26,
    mtPer40ft: 27,
    unitsPer20ft: 520,
    unitsPer40ft: 540,
    unitLabel: { vi: 'bao 50kg', en: '50kg sacks' },
    loadingNote20ft: { vi: '520 bao / container 20ft hoặc 27 MT / 40ft', en: '520 bags / 20ft FCL or 27 MT / 40ft FCL' },
    leadTimeDays: 5,
    icon: 'truck',
  },
  {
    id: 'oem',
    title: { vi: 'Private Label OEM', en: 'Private Label OEM' },
    badge: 'OEM',
    material: 'Custom',
    description: {
      vi: 'Gia công đóng gói theo thương hiệu riêng, hỗ trợ thiết kế nhãn mác đa ngôn ngữ và mã vạch GS1.',
      en: 'Full private-label contract packing with multilingual regulatory artwork support and GS1 barcode compliance.',
    },
    mtPer20ft: 24,
    mtPer40ft: 27,
    unitsPer20ft: 960,
    unitsPer40ft: 1080,
    unitLabel: { vi: 'đơn vị đóng gói chuẩn 25kg quy đổi', en: 'equivalent 25kg export units' },
    loadingNote20ft: { vi: 'Thời gian hoàn thiện in ấn & đóng gói lô đầu', en: 'First-lot cylinder printing & packing turnaround' },
    leadTimeDays: 14,
    highlight: true,
    icon: 'oem',
  },
];

export const OFFICES = [
  {
    city: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City' },
    address: { vi: 'Tầng 14, Tòa nhà Saigon Centre, Quận 1', en: '14F, Saigon Centre Tower, District 1' },
  },
  {
    city: { vi: 'Cần Thơ (Nhà máy)', en: 'Can Tho (Mill)' },
    address: { vi: 'KCN Trà Nóc II, Quận Ô Môn', en: 'Tra Noc II Industrial Park, O Mon District' },
  },
  {
    city: { vi: 'Rotterdam (EU)', en: 'Rotterdam (EU)' },
    address: { vi: 'Blaak 520, 3011 TA Rotterdam', en: 'Blaak 520, 3011 TA Rotterdam' },
  },
];

export const SEAPORT_DISTANCES = [
  { name: { vi: 'Cảng Cát Lái (HCMC)', en: 'Cat Lai Port (HCMC)' }, distance: '18 km' },
  { name: { vi: 'Cảng Cái Mép – Thị Vải', en: 'Cai Mep – Thi Vai Deep Port' }, distance: '52 km' },
  { name: { vi: 'Cảng Cái Cui (Cần Thơ)', en: 'Cai Cui Port (Can Tho)' }, distance: '8 km' },
];
