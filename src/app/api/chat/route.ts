import { answerChat } from "@/features/chat/api/chatData";
import { parseChatRequest } from "@/features/chat/chatEngine";

/** POST /api/chat with { message } or { topicId }. Returns { reply }. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Nội dung gửi lên không phải JSON hợp lệ" }, { status: 400 });
  }
  const chatRequest = parseChatRequest(body);
  if (!chatRequest) {
    return Response.json({ message: "Cần gửi message (tối đa 300 ký tự) hoặc topicId" }, { status: 400 });
  }
  return Response.json({ reply: await answerChat(chatRequest) });
}