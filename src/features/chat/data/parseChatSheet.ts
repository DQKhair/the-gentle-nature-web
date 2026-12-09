// Loaded directly by Node in scripts/excel-to-json.mts, so runtime imports keep their ".ts" extension.
import {
  splitLines,
  type SheetRow,
} from "../../shop/data/parseProductSheet.ts";
import type { ChatCta, ChatTopic } from "../types";

export const CHAT_COLUMNS = [
  "id",
  "question",
  "keywords",
  "answer",
  "productSlugs",
  "cta",
  "featured",
] as const;

const CTA_VALUES: ChatCta[] = ["fanpage", "zalo"];
const YES = ["true", "1", "yes", "có", "co", "x"];

/**
 * Converts rows of the "chat" sheet into validated topics.
 * Throws one error that lists every problem, like the product sheet parser.
 */
export function parseChatRows(
  rows: SheetRow[],
  productSlugs: readonly string[],
): ChatTopic[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const topics: ChatTopic[] = [];

  rows.forEach((row, index) => {
    const line = `Sheet chat, dòng ${index + 2}`;
    const get = (key: string) => (row[key] ?? "").trim();
    const id = get("id");
    const question = get("question");
    const answer = get("answer");
    if (!id && !question && !answer) return;

    if (!id) errors.push(`${line}: thiếu id`);
    if (!question) errors.push(`${line}: thiếu question`);
    if (!answer) errors.push(`${line}: thiếu answer`);
    if (id && seenIds.has(id)) errors.push(`${line}: id "${id}" bị trùng`);
    seenIds.add(id);

    const slugs = splitLines(row.productSlugs);
    for (const slug of slugs) {
      if (!productSlugs.includes(slug))
        errors.push(`${line}: không có sản phẩm với slug "${slug}"`);
    }

    const cta = get("cta").toLowerCase();
    if (cta && !CTA_VALUES.includes(cta as ChatCta)) {
      errors.push(
        `${line}: cta "${cta}" không hợp lệ (${CTA_VALUES.join(", ")} hoặc để trống)`,
      );
    }

    topics.push({
      id,
      question,
      keywords: splitLines(row.keywords),
      answer,
      productSlugs: slugs,
      ...(cta && { cta: cta as ChatCta }),
      featured: YES.includes(get("featured").toLowerCase()),
    });
  });

  if (errors.length)
    throw new Error(`File Excel có lỗi:\n- ${errors.join("\n- ")}`);
  return topics;
}
