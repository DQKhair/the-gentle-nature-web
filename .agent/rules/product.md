---
trigger: always_on
---

# Product and content rules

## The store
- Brand: **Tiệm Mộc Lành** (local name) / **The Gentle Nature**, same identity as the Facebook fanpage. Logo: tree of life with water roots in a blue ring, wordmark "Mộc" in navy (`features/shop/assets/logo-mark.png`, transparent outside the ring, white inside). Colors: `brand` #354f35 (green), `brand-blue` #104377 (navy from the logo wordmark), plus the tokens in `globals.css`. The header wordmark is "Tiệm Mộc" in navy and "Lành" in green.
- Sells natural personal and household care in twelve categories: shampoo, body wash, face wash, scrub, acne cream, sunscreen, intimate care, mouthwash, massage balm, laundry detergent, dish soap, surface cleaner. Category ids live in `categories.ts`.
- Some products come in variants at the same price (iWash blue/pink, Soothe+ D&H men/women). Variants are listed in the `variants` column; the buyer picks one on the product page, or in a popup after pressing "Thêm vào giỏ" on a product card, and each variant is its own cart line. A variant can name a button tone (`blue` for men or blue products, `pink` for women or pink products); variants without a tone use the default dark style.
- Free shipping: nationwide for orders from `FREE_SHIPPING_THRESHOLD` (799.000đ), worded through `FREE_SHIPPING_TEXT`.
- Audience is Vietnamese. All user-facing text is Vietnamese with correct diacritics, written plainly and warmly.
- This is a real store, not a demo. Never label pages or features as demo, sample or test.
- Fanpage: set through `NEXT_PUBLIC_FACEBOOK_URL`. Orders are currently confirmed through the fanpage because there is no checkout yet.

## Honesty (required)
- Do not invent facts: no made-up reviews, ratings, review counts, certifications, awards, ingredients, policies (returns, warranty), prices, discounts or stock levels. Show ratings and `aggregateRating` only from real review data.
- Product copy is rewritten from the supplier's description and must keep its meaning. Leave a field empty when the source has no information (for example usage steps); the UI hides empty sections.
- No medical claims for cosmetics ("chữa", "điều trị" a disease). Use "hỗ trợ", "làm dịu", "giúp".
- When the shop's real situation is unknown (shipping fee, gifts, delivery time), ask the owner instead of guessing, and flag existing placeholder content that still needs confirmation.
- The chat assistant answers only from prepared data. When nothing matches it apologises ("Xin lỗi bạn, hiện tại hệ thống chưa tìm thấy thông tin phù hợp...") and offers the fanpage. It must not pretend to know things that are not in the data.

## Chat assistant
- Name: "Mộc Lành", shown as a robot mascot with the brand leaf on its antenna (`AssistantRobot`). Do not describe it as AI-powered in the UI until a real AI model is connected through `answerChat`.
- Topic keywords should be distinctive after accent removal. "da dầu" (oily skin) and "da đầu" (scalp) both become "da dau", so use "da nhờn" for oily skin.

## Pending confirmation from the owner
- The four customer reviews in `content.ts` are placeholders and must be replaced with real reviews or removed.
- The trust strip claims (vegan, paraben-free, cruelty-free, dermatologist tested), the canvas bag gift and the 10 percent combo discount (not applied in the cart) need confirmation.
- Sizes differ between the shop images and aorishop.vn (AZ Care 250ml vs 260ml, Papaky 20g vs 30g, Soothe+ women 30ml vs 100ml). The site uses the supplier values until the owner confirms. iWash is listed as the 1 litre size; the supplier also sells 3.8 litres.
- Claims printed on the new shop images that the supplier does not make or that read as medical ("giảm đau nhức xương khớp", "thanh lọc cơ thể", "ngăn ngừa viêm nhiễm, nấm ngứa, bệnh nam khoa, phụ khoa") are left out of the product copy.
- Product data and photos come from the supplier site aorishop.vn. Confirm the right to reuse them before launch.