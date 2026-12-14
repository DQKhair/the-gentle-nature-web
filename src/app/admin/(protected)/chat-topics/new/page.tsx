import type { Metadata } from "next";
import { listAdminProducts } from "@/features/admin/api/adminApi";
import { ChatTopicForm } from "@/features/admin/components/ChatTopicForm";
import { EMPTY_CHAT_TOPIC_FORM } from "@/features/admin/chatTopicForm";
import { toProductChoices } from "@/features/admin/toProductChoices";

export const metadata: Metadata = { title: "Thêm câu hỏi" };

export default async function NewChatTopicPage() {
  const products = await listAdminProducts();
  return (
    <>
      <h1 className="mb-6 font-heading text-3xl font-bold text-ink">Thêm câu hỏi</h1>
      <ChatTopicForm
        values={EMPTY_CHAT_TOPIC_FORM}
        products={toProductChoices(products)}
        isEditing={false}
      />
    </>
  );
}
