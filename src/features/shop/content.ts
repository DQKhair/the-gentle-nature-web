export const navLinks = [
  { label: "Danh mục", href: "/#categories" },
  { label: "Sản phẩm", href: "/#products" },
  { label: "Đánh giá", href: "/#reviews" },
  { label: "Ưu đãi", href: "/#offers" },
] as const;

export const trustItems = [
  "Thuần chay",
  "Không paraben",
  "Chiết xuất thiên nhiên",
  "Da nhạy cảm dùng được",
  "Không thử nghiệm trên động vật",
  "Đã kiểm nghiệm da liễu",
] as const;

/** Discount shown on the offer banner when buying the whole clean-skin combo. */
export const COMBO_DISCOUNT_PERCENT = 10;

/** Products in the clean-skin combo, used by the hero slide and the offer banner. */
export const skinCareComboSlugs = [
  "sua-rua-mat-tinh-chat-trai-nhau-dh",
  "tay-te-bao-chet-ca-phe-dh-skin-uv",
  "kem-mun-aori-bio-acne-spot-treatment",
  "kem-chong-nang-antisun-spf50",
] as const;

export type HeroSlide = {
  tag: string;
  title: string;
  text: string;
  cta: string;
  /** Where the button goes. Defaults to the first product's detail page. */
  href?: string;
  gradient: string;
  /** Products shown in the photo collage, the first one is the large photo. */
  productSlugs: readonly string[];
};

export const heroSlides: HeroSlide[] = [
  {
    tag: "Chăm sóc tóc",
    title: "Mái tóc khỏe từ thiên nhiên",
    text: "Dầu gội bồ kết, gừng và tinh dầu bưởi. Sạch da đầu, tóc suôn mượt không cần dầu xả.",
    cta: "Mua dầu gội",
    gradient: "from-[#e4f1df] via-[#f3f8ef] to-[#d6ead2]",
    productSlugs: ["dau-goi-thao-moc-hoa-vuong", "sua-tam-moon-kiss-ngoc-trai"],
  },
  {
    tag: "Bảo vệ da mỗi ngày",
    title: "Chống nắng mỗi ngày, da sáng khỏe",
    text: "SPF50+ PA+++ bảo vệ da trước tia UVA/UVB, dưỡng ẩm và làm sáng nhẹ.",
    cta: "Mua chống nắng",
    gradient: "from-[#fff3cf] via-[#fffaf0] to-[#fde8a8]",
    productSlugs: [
      "kem-chong-nang-antisun-spf50",
      "kem-mun-aori-bio-acne-spot-treatment",
    ],
  },
  {
    tag: "Da sạch, da sáng",
    title: "Combo sạch da từ A đến Z",
    text: "Sữa rửa mặt, tẩy tế bào chết và kem chấm mụn cho chu trình làm sạch trọn vẹn.",
    cta: "Xem combo",
    href: "/#products",
    gradient: "from-[#fde4ec] via-[#fff6f9] to-[#f4d6e6]",
    productSlugs: skinCareComboSlugs,
  },
];
export const reviews = [
  {
    name: "Minh Anh",
    text: "Dầu gội bồ kết dùng hai tuần là hết ngứa da đầu. Mùi dễ chịu, không bết tóc.",
    tag: "Dầu gội",
  },
  {
    name: "Hoài Thu",
    text: "Kem chống nắng nhẹ, không để lại vệt trắng và không gây bí da dù mình da dầu.",
    tag: "Chống nắng",
  },
  {
    name: "Quốc Bảo",
    text: "Kem chấm mụn xẹp nhanh sau vài ngày, vết thâm mờ dần. Sẽ mua lại.",
    tag: "Kem mụn",
  },
  {
    name: "Thảo Vy",
    text: "Tẩy tế bào chết cà phê làm da mịn rõ rệt mà không rát. Đóng gói đẹp.",
    tag: "Tẩy da chết",
  },
];
