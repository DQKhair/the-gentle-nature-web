"use client";

import { useRef, useState } from "react";
import { requestChatReply } from "../api/chatClient";
import type { ChatReply, ChatRequest, ChatSuggestion } from "../types";

type ChatEntry =
  | { role: "user"; text: string }
  | { role: "bot"; reply: ChatReply };

export type ChatMessage = ChatEntry & { id: number };

export const GREETING_TEXT =
  "Xin chào! Mình là Mộc Lành, trợ lý tư vấn của tiệm. Bạn chọn một câu hỏi bên dưới hoặc gõ điều bạn cần tư vấn nhé.";

const ERROR_TEXT =
  "Xin lỗi bạn, hệ thống đang gặp sự cố nên mình chưa trả lời được. Bạn thử lại sau ít phút hoặc nhắn Fanpage để tiệm hỗ trợ nhé.";

/** Conversation state: the message list, the typing indicator and the send action. */
export function useChat(featured: ChatSuggestion[]) {
  const nextId = useRef(1);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "bot",
      reply: { text: GREETING_TEXT, products: [], suggestions: featured },
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const append = (entry: ChatEntry) => {
    const id = nextId.current++;
    setMessages((current) => [...current, { ...entry, id }]);
  };

  const send = async (request: ChatRequest, label: string) => {
    if (isTyping) return;
    append({ role: "user", text: label });
    setIsTyping(true);
    try {
      append({ role: "bot", reply: await requestChatReply(request) });
    } catch {
      append({
        role: "bot",
        reply: {
          text: ERROR_TEXT,
          products: [],
          cta: "fanpage",
          suggestions: [],
        },
      });
    } finally {
      setIsTyping(false);
    }
  };

  return { messages, isTyping, send };
}
