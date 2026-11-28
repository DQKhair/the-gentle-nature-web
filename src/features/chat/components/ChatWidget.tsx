"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";
import { useCart } from "@/features/shop/components/CartContext";
import { SPRING_SNAPPY } from "@/features/shop/motion";
import { MAX_MESSAGE_LENGTH, suggestTopics } from "../chatEngine";
import { useChat } from "../hooks/useChat";
import type { ChatSuggestion } from "../types";
import { AssistantAvatar } from "./AssistantAvatar";
import { ChatBotMessage } from "./ChatBotMessage";
import { TypingIndicator } from "./TypingIndicator";

export const ASSISTANT_NAME = "Mộc Lành";
/** The teaser bubble next to the launcher appears after a short delay and hides itself. */
const TEASER_SHOW_MS = 1500;
const TEASER_HIDE_MS = 9000;

/** Floating chat: a launcher button and a panel with prepared answers served by POST /api/chat. */
export function ChatWidget({ suggestions }: { suggestions: ChatSuggestion[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [showTeaser, setShowTeaser] = useState(false);
  const { messages, isTyping, send } = useChat(suggestTopics("", suggestions));
  const { openCart } = useCart();
  const pathname = usePathname();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // product pages show a sticky "add to cart" bar at the bottom on phones
  const raiseOnMobile = pathname.startsWith("/products/");
  const typedSuggestions = draft.trim()
    ? suggestTopics(draft, suggestions)
    : [];

  useEffect(() => {
    const show = window.setTimeout(() => setShowTeaser(true), TEASER_SHOW_MS);
    const hide = window.setTimeout(() => setShowTeaser(false), TEASER_HIDE_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    logRef.current?.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const askSuggestion = (suggestion: ChatSuggestion) => {
    setDraft("");
    send({ topicId: suggestion.id }, suggestion.question);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setDraft("");
    send({ message }, message);
  };

  const handleOpenCart = () => {
    setIsOpen(false);
    openCart();
  };

  const lastBotId = messages.findLast((message) => message.role === "bot")?.id;

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            aria-label="Mở chat tư vấn"
            aria-expanded={false}
            onClick={() => {
              setShowTeaser(false);
              setIsOpen(true);
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={SPRING_SNAPPY}
            className={`group fixed right-5 z-40 cursor-pointer rounded-full shadow-[0_10px_30px_rgba(53,79,53,0.35)] ${
              raiseOnMobile ? "bottom-24 md:bottom-5" : "bottom-5"
            }`}
          >
            <AssistantAvatar size="lg" animated spinning online />
            <span
              aria-hidden="true"
              className="absolute -top-1 -left-1 flex h-6 w-6 animate-bounce items-center justify-center rounded-full bg-sun text-xs text-ink shadow-md [animation-duration:2s]"
            >
              ✦
            </span>
            <AnimatePresence>
              {showTeaser && (
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 12, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 12, scale: 0.9 }}
                  transition={SPRING_SNAPPY}
                  className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-left text-xs whitespace-nowrap text-ink shadow-lg ring-1 ring-black/5 md:block"
                >
                  <span className="block font-semibold text-brand">
                    Hỏi {ASSISTANT_NAME} nhé!
                  </span>
                  <span className="text-muted">
                    Tư vấn sản phẩm cho bạn và gia đình
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={`Chat tư vấn ${siteConfig.localName}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={SPRING_SNAPPY}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-cream shadow-2xl sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[min(620px,calc(100dvh-2.5rem))] sm:w-[390px] sm:rounded-3xl"
          >
            <header className="flex items-center gap-3 bg-gradient-to-r from-brand to-leaf px-4 py-3.5 text-white">
              <AssistantAvatar size="md" animated online />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block font-semibold">
                  Trợ lý {ASSISTANT_NAME}
                </span>
                <span className="text-xs text-white/80">
                  Tư vấn sản phẩm {siteConfig.localName}
                </span>
              </span>
              <button
                type="button"
                aria-label="Đóng chat"
                onClick={() => setIsOpen(false)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-2xl leading-none transition hover:bg-white/15"
              >
                ×
              </button>
            </header>

            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
            >
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={
                    message.role === "user"
                      ? "flex justify-end"
                      : "flex items-start gap-2"
                  }
                >
                  {message.role === "user" ? (
                    <p className="max-w-[80%] rounded-2xl rounded-tr-sm bg-brand px-4 py-2.5 text-sm text-white">
                      {message.text}
                    </p>
                  ) : (
                    <>
                      <AssistantAvatar size="sm" />
                      <ChatBotMessage
                        reply={message.reply}
                        showSuggestions={message.id === lastBotId && !isTyping}
                        onSuggestion={askSuggestion}
                        onOpenCart={handleOpenCart}
                        onNavigate={() => setIsOpen(false)}
                      />
                    </>
                  )}
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-start gap-2">
                  <AssistantAvatar size="sm" />
                  <TypingIndicator />
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="relative border-t border-black/5 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <AnimatePresence>
                {typedSuggestions.length > 0 && (
                  <motion.ul
                    aria-label="Gợi ý theo nội dung đang gõ"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-x-3 bottom-full mb-2 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5"
                  >
                    {typedSuggestions.map((suggestion) => (
                      <li key={suggestion.id}>
                        <button
                          type="button"
                          onClick={() => askSuggestion(suggestion)}
                          className="w-full cursor-pointer px-4 py-2.5 text-left text-sm text-ink transition hover:bg-cream"
                        >
                          {suggestion.question}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
              <div className="flex items-center gap-2">
                <label htmlFor="chat-message" className="sr-only">
                  Nhập câu hỏi
                </label>
                <input
                  ref={inputRef}
                  id="chat-message"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={MAX_MESSAGE_LENGTH}
                  autoComplete="off"
                  placeholder="Bạn cần tư vấn gì?"
                  className="min-w-0 flex-1 rounded-full bg-cream px-4 py-3 text-base text-ink outline-none ring-1 ring-black/5 transition focus:ring-brand sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || isTyping}
                  className="cursor-pointer rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Gửi
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
