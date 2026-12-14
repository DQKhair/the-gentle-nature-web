import type { ChatCta } from "../chat/types";
import {
  joinLines,
  readCheckbox,
  readInteger,
  readText,
  splitLines,
  toSlug,
} from "./formText";
import type { AdminChatTopic } from "./types";

const CTA_VALUES: ChatCta[] = ["fanpage", "zalo"];

export type ChatTopicPayload = {
  question: string;
  keywords: string[];
  answer: string;
  productSlugs: string[];
  cta: ChatCta | null;
  featured: boolean;
  sortOrder: number;
};

export type ChatTopicFormValues = {
  id: string;
  question: string;
  keywords: string;
  answer: string;
  productSlugs: string[];
  cta: string;
  featured: boolean;
  sortOrder: string;
};

export const EMPTY_CHAT_TOPIC_FORM: ChatTopicFormValues = {
  id: "",
  question: "",
  keywords: "",
  answer: "",
  productSlugs: [],
  cta: "",
  featured: false,
  sortOrder: "0",
};

const isCta = (value: string): value is ChatCta =>
  (CTA_VALUES as string[]).includes(value);

/** Reads the topic form. The id is only read when creating; it is the topic's permanent key. */
export function parseChatTopicForm(
  formData: FormData,
): { id: string; payload: ChatTopicPayload } | { error: string } {
  const sortOrder = readInteger(formData, "sortOrder") ?? 0;
  if (Number.isNaN(sortOrder) || sortOrder < 0)
    return { error: "Thứ tự phải là số nguyên từ 0" };
  const question = readText(formData, "question");
  const cta = readText(formData, "cta");
  return {
    id: readText(formData, "id") || toSlug(question).slice(0, 80),
    payload: {
      question,
      keywords: splitLines(readText(formData, "keywords")),
      answer: readText(formData, "answer"),
      productSlugs: formData
        .getAll("productSlugs")
        .filter((value): value is string => typeof value === "string"),
      cta: isCta(cta) ? cta : null,
      featured: readCheckbox(formData, "featured"),
      sortOrder,
    },
  };
}

export const toChatTopicFormValues = (topic: AdminChatTopic): ChatTopicFormValues => ({
  id: topic.id,
  question: topic.question,
  keywords: joinLines(topic.keywords),
  answer: topic.answer,
  productSlugs: topic.productSlugs,
  cta: topic.cta ?? "",
  featured: topic.featured,
  sortOrder: String(topic.sortOrder),
});
