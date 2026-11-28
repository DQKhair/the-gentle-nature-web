import { formatPrice } from "./products";

/** Orders at or above this subtotal (VND) ship for free nationwide. Shared by the cart, product page and chat. */
export const FREE_SHIPPING_THRESHOLD = 799000;

/** The free-shipping promise shown in the announcement bar and on product pages. */
export const FREE_SHIPPING_TEXT = `Miễn phí vận chuyển toàn quốc cho đơn từ ${formatPrice(FREE_SHIPPING_THRESHOLD)}`;
