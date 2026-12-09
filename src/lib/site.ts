const httpsUrlOrUndefined = (value: string | undefined) =>
  value?.startsWith("https://") ? value : undefined;

export const siteConfig = {
  name: "The Gentle Nature",
  localName: "Tiệm Mộc Lành",
  description:
    "Dầu gội, sữa tắm, chăm sóc da, nước súc miệng, nước giặt, nước rửa chén và tẩy rửa đa năng từ thành phần thiên nhiên.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "vi_VN",
  currency: "VND",
  /** Facebook fanpage. Set NEXT_PUBLIC_FACEBOOK_URL in .env.local; links are hidden while it is empty. */
  facebookUrl: httpsUrlOrUndefined(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  /** Zalo accounts that answer customers. The first one is the main consulting line. */
  zaloContacts: [
    { label: "Zalo tư vấn", phone: "0355198758" },
    { label: "Zalo hỗ trợ", phone: "0397720128" },
  ],
} as const;

/** Opens a Zalo chat with the given phone number (works in the app and in the browser). */
export const getZaloUrl = (phone: string) => `https://zalo.me/${phone}`;

/** Where every "Cần tư vấn" button leads. */
export const consultZaloUrl = getZaloUrl(siteConfig.zaloContacts[0].phone);
