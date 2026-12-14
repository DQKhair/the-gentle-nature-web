import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteChatTopic } from "@/features/admin/actions/chatTopicActions";
import { findAdminChatTopic, listAdminProducts } from "@/features/admin/api/adminApi";
import { ActionButton } from "@/features/admin/components/ActionButton";
import { dangerButtonClass } from "@/features/admin/components/adminStyles";
import { ChatTopicForm } from "@/features/admin/components/ChatTopicForm";
import { toChatTopicFormValues } from "@/features/admin/chatTopicForm";
import { toProductChoices } from "@/features/admin/toProductChoices";

export const metadata: Metadata = { title: "Sửa câu hỏi" };

export default async function EditChatTopicPage({
  params,
}: PageProps<"/admin/chat-topics/[id]">) {
  const { id } = await params;
  const [topic, products] = await Promise.all([findAdminChatTopic(id), listAdminProducts()]);
  if (!topic) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-ink">{topic.question}</h1>
        <ActionButton
          action={deleteChatTopic}
          fields={{ id: topic.id }}
          className={dangerButtonClass}
          confirmMessage="Xóa câu hỏi này khỏi trợ lý chat? Không thể hoàn tác."
        >
          Xóa
        </ActionButton>
      </div>
      <ChatTopicForm
        values={toChatTopicFormValues(topic)}
        products={toProductChoices(products)}
        isEditing
      />
    </div>
  );
}
