/** A real customer recommendation of the Fanpage on Facebook, quoted with the customer's permission. */
export type Review = {
  name: string;
  text: string;
  /** What the customer used, for example "Dầu gội". Leave out when the review does not say. */
  tag?: string;
  /** Link to the original review on Facebook (https only), shown as proof. */
  sourceUrl?: string;
};

/**
 * Real reviews only. Add one after the customer agrees to be quoted, and keep the original wording.
 * While this list is empty the reviews section and its menu link are hidden.
 */
export const reviews: Review[] = [
  {
    name: "Hoàng Đệ",
    text: "sản phẩm tốt tư vấn nhiệt tình",
  },
  {
    name: "Tuân Đía",
    text: "Nhân viên tư vấn và chăm sóc nhiệt tình tận tâm, đóng gói thì rất đẹp nhìn vô cái là ưng cái bụng liền hà, kèm theo những dòng chữ hướng dẫn sử dụng và vài lời cảm ơn mà ta nói đọc xong cảm giác nó sướng rân rân hết cả người. Chúc shop mua may bán đắt nhen. Ủng hộ shop liên hồi👍",
  },
  {
    name: "Lê Hồng Thắm",
    text: "Sản phẩm bên shop rất tốt ạ, nhân viên tư vẫn hỗ trợ nhiệt tình",
  },
  {
    name: "Phạm Thị Kim Yến",
    text: "Mình thích mua hàng bên bạn này tv rất nhiệt tình có tâm sẽ ủng hộ lâu dài.",
  },
];

/** Reviews are optional, so their menu link only shows when there is a review to show. */
const reviewsLink = { label: "Đánh giá", href: "/#reviews" };

export const navLinks: { label: string; href: string }[] = [
  { label: "Danh mục", href: "/#categories" },
  { label: "Sản phẩm", href: "/#products" },
  ...(reviews.length > 0 ? [reviewsLink] : []),
  { label: "Ưu đãi", href: "/#offers" },
];

/** Plain statements the shop can stand behind. Do not add a claim without a document that proves it. */
export const trustItems = [
  "Da nhạy cảm dùng được",
  "Hướng đến thành phần thiên nhiên",
  "Thành phần ghi rõ trên từng sản phẩm",
  "Thông tin theo công bố của nhà sản xuất",
  "Tư vấn trực tiếp qua Zalo và Fanpage",
  "Chăm sóc cho cả gia đình",
] as const;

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
    cta: "Xem dầu gội",
    gradient: "from-[#e4f1df] via-[#f3f8ef] to-[#d6ead2]",
    productSlugs: ["dau-goi-thao-moc-hoa-vuong", "sua-tam-moon-kiss-ngoc-trai"],
  },
  {
    tag: "Bảo vệ da mỗi ngày",
    title: "Chống nắng mỗi ngày, da sáng khỏe",
    text: "SPF50+ PA+++ bảo vệ da trước tia UVA/UVB, dưỡng ẩm và làm sáng nhẹ.",
    cta: "Xem kem chống nắng",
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
