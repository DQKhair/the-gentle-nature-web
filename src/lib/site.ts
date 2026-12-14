const httpsUrlOrUndefined = (value: string | undefined) =>
  value?.startsWith("https://") ? value : undefined;

type ZaloContact = { label: string; phone: string };

const GA_ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-";

/** A Google Analytics 4 measurement id such as "G-ABC123XYZ9". Anything else is ignored. */
const measurementIdOrUndefined = (value: string | undefined) =>
  value?.startsWith("G-") && [...value].every((ch) => GA_ID_CHARS.includes(ch))
    ? value
    : undefined;

const emailOrUndefined = (value: string | undefined) =>
  value?.includes("@") ? value : undefined;

const zaloConsultPhone = process.env.NEXT_PUBLIC_ZALO_CONSULT_PHONE;
const zaloSupportPhone = process.env.NEXT_PUBLIC_ZALO_SUPPORT_PHONE;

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
  /** Zalo accounts that answer customers. Accounts without a phone number in the environment are left out. */
  zaloContacts: [
    { label: "Zalo tư vấn", phone: zaloConsultPhone },
    { label: "Zalo hỗ trợ", phone: zaloSupportPhone },
  ].filter((contact): contact is ZaloContact => Boolean(contact.phone)),
  /** Google Analytics 4 measurement id. Set NEXT_PUBLIC_GA_MEASUREMENT_ID in the host environment; nothing is tracked while it is empty. */
  googleAnalyticsId: measurementIdOrUndefined(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  ),
  /** Support email. Set NEXT_PUBLIC_SUPPORT_EMAIL in .env.local; the links are hidden while it is empty. */
  supportEmail: emailOrUndefined(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
};

/** Opens a Zalo chat with the given phone number (works in the app and in the browser). */
export const getZaloUrl = (phone: string) => `https://zalo.me/${phone}`;

/** Where every "Cần tư vấn" button leads. */
export const consultZaloUrl = zaloConsultPhone
  ? getZaloUrl(zaloConsultPhone)
  : undefined;
