import type { Metadata } from "next";
import Link from "next/link";
import { adminChatTopicPath, ADMIN_NEW_CHAT_TOPIC_PATH } from "@/features/admin/adminPaths";
import { listAdminChatTopics } from "@/features/admin/api/adminApi";
import {
  cardClass,
  primaryButtonClass,
} from "@/features/admin/components/adminStyles";

export const metadata: Metadata = { title: "Câu hỏi chat" };

export default async function AdminChatTopicsPage() {
  const topics = await listAdminChatTopics();
  return (
    <>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-ink">Câu hỏi chat</h1>
        <Link href={ADMIN_NEW_CHAT_TOPIC_PATH} className={primaryButtonClass}>
          Thêm câu hỏi
        </Link>
      </div>
      <p className="mb-6 text-sm text-muted">
        Trợ lý Mộc Lành chỉ trả lời từ các câu hỏi này và danh sách sản phẩm. Khi không khớp, trợ lý xin lỗi và mời khách
        nhắn Fanpage.
      </p>
      <ul className="space-y-3">
        {topics.map((topic) => (
          <li key={topic.id} className={cardClass}>
            <Link
              href={adminChatTopicPath(topic.id)}
              className="font-semibold text-ink underline-offset-4 hover:underline"
            >
              {topic.question}
            </Link>
            <p className="mt-1 text-sm text-muted">
              {topic.keywords.length} từ khóa · {topic.productSlugs.length} sản phẩm
              {topic.featured && " · Gợi ý khi mở chat"}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
