"use client";

import Image from "next/image";
import Link from "next/link";
import { FacebookLink } from "@/features/shop/components/FacebookLink";
import { formatPrice } from "@/features/shop/products";
import type { ChatReply, ChatSuggestion } from "../types";
import { SuggestionChips } from "./SuggestionChips";

type Props = {
  reply: ChatReply;
  /** Only the latest reply offers clickable follow-up questions. */
  showSuggestions: boolean;
  onSuggestion: (suggestion: ChatSuggestion) => void;
  onOpenCart: () => void;
  onNavigate: () => void;
};

export function ChatBotMessage({
  reply,
  showSuggestions,
  onSuggestion,
  onOpenCart,
  onNavigate,
}: Props) {
  return (
    <div className="max-w-[88%] space-y-2.5">
      <p className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-xs">
        {reply.text}
      </p>

      {reply.products.length > 0 && (
        <ul className="space-y-2">
          {reply.products.map((product) => (
            <li key={product.slug}>
              <Link
                href={product.href}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-2xl bg-white p-2 pr-3 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream">
                  {product.image && (
                    <Image
                      src={product.image.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-sm font-semibold text-ink">
                    {product.name}
                  </span>
                  <span className="text-sm font-bold text-brand">
                    {formatPrice(product.price)}
                  </span>
                </span>
                <span aria-hidden="true" className="text-muted">
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {reply.cta === "fanpage" && (
        <FacebookLink
          variant="pill"
          className="bg-[#1877f2] text-white shadow-sm"
        />
      )}
      {reply.cta === "cart" && (
        <button
          type="button"
          onClick={onOpenCart}
          className="cursor-pointer rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
        >
          Mở giỏ hàng
        </button>
      )}

      {showSuggestions && reply.suggestions.length > 0 && (
        <SuggestionChips
          suggestions={reply.suggestions}
          onSelect={onSuggestion}
        />
      )}
    </div>
  );
}
