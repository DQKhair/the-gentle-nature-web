"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { buttonClass } from "@/features/shop/components/Button";
import { SPRING_SNAPPY, SPRING_SOFT } from "@/features/shop/motion";
import { PRIVACY_POLICY_PATH } from "@/features/shop/privacyPolicy";
import { consultZaloUrl } from "@/lib/site";
import { sendConsultRequest } from "../api/consultClient";
import { MAX_NAME_LENGTH, normalizePhone } from "../consultRequest";
import { ConsultProductItem } from "./ConsultProductItem";
import { useConsult, type ConsultSelection } from "./ConsultContext";

const NAME_ERROR = "Bạn nhập tên để tiệm tiện xưng hô nhé.";
const CONSENT_ERROR = "Bạn cần đồng ý với Chính sách bảo mật để gửi yêu cầu.";
const PHONE_ERROR =
  "Số điện thoại chưa đúng. Bạn nhập 10 số, ví dụ 0912345678.";
const inputClass =
  "mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-base text-ink ring-1 ring-black/10 outline-none transition focus:ring-brand";

type Status =
  | { kind: "editing"; error?: string }
  | { kind: "sending" }
  | { kind: "sent"; phone: string };

export function ConsultForm({
  selections,
}: {
  selections: ConsultSelection[];
}) {
  const { closeConsult } = useConsult();
  const [choices, setChoices] = useState(() =>
    selections.map(({ product, variant }) => ({
      product,
      variant: variant ?? product.variants[0],
    })),
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [hasConsented, setHasConsented] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const nameRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeConsult();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeConsult]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setStatus({ kind: "editing", error: NAME_ERROR });
      return;
    }
    const normalizedPhone = normalizePhone(phone);
    if (!normalizedPhone) {
      setStatus({ kind: "editing", error: PHONE_ERROR });
      return;
    }
    if (!hasConsented) {
      setStatus({ kind: "editing", error: CONSENT_ERROR });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      await sendConsultRequest({
        name,
        phone: normalizedPhone,
        website: honeypot,
        consent: true,
        items: choices.map(({ product, variant }) => ({
          slug: product.slug,
          variantId: variant?.id,
        })),
      });
      setStatus({ kind: "sent", phone: normalizedPhone });
    } catch (error) {
      setStatus({
        kind: "editing",
        error: error instanceof Error ? error.message : PHONE_ERROR,
      });
    }
  };

  const isSending = status.kind === "sending";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeConsult}
        className="fixed inset-0 bg-ink/40 backdrop-blur-sm"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={SPRING_SOFT}
        className="relative z-10 max-h-dvh w-full max-w-md overflow-y-auto rounded-t-3xl bg-background p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
      >
        {status.kind === "sent" ? (
          <div className="py-4 text-center">
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-2xl text-white"
            >
              ✓
            </span>
            <h2
              id={titleId}
              className="font-display mt-4 text-xl font-semibold text-ink"
            >
              Tiệm đã nhận được yêu cầu
            </h2>
            <p role="status" className="mt-2 text-sm text-muted">
              Tiệm sẽ liên hệ với bạn qua số {status.phone} để tư vấn.
            </p>
            <button
              type="button"
              onClick={closeConsult}
              className={buttonClass(
                "dark",
                "mt-6 min-h-11 w-full cursor-pointer",
              )}
            >
              Đóng
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex items-start justify-between gap-3">
              <h2
                id={titleId}
                className="font-display text-xl font-semibold text-ink"
              >
                Nhận tư vấn
              </h2>
              <button
                type="button"
                aria-label="Đóng"
                onClick={closeConsult}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-cream text-lg text-ink transition hover:bg-ink hover:text-white"
              >
                ×
              </button>
            </div>
            <p className="mt-1 text-sm text-muted">
              Để lại số điện thoại, tiệm sẽ liên hệ tư vấn về{" "}
              {choices.length > 1 ? "các sản phẩm" : "sản phẩm"} bạn đã chọn.
            </p>

            <ul className="mt-4 max-h-72 space-y-4 overflow-y-auto rounded-2xl bg-cream p-3">
              {choices.map((choice, index) => (
                <ConsultProductItem
                  key={choice.product.id}
                  {...choice}
                  onVariantChange={(variant) =>
                    setChoices((previous) =>
                      previous.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, variant } : entry,
                      ),
                    )
                  }
                />
              ))}
            </ul>

            <label className="mt-5 block text-sm font-semibold text-ink">
              Tên của bạn
              <input
                type="text"
                ref={nameRef}
                required
                autoComplete="name"
                maxLength={MAX_NAME_LENGTH}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="mt-4 block text-sm font-semibold text-ink">
              Số điện thoại (Zalo hoặc điện thoại)
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                aria-invalid={status.kind === "editing" && !!status.error}
                className={inputClass}
                placeholder="0912 345 678"
              />
            </label>
            <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                required
                checked={hasConsented}
                onChange={(event) => setHasConsented(event.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand"
              />
              <span>
                Tôi đồng ý để Tiệm Mộc Lành dùng tên và số điện thoại của tôi để
                liên hệ tư vấn, theo{" "}
                <Link
                  href={PRIVACY_POLICY_PATH}
                  target="_blank"
                  className="font-semibold text-brand underline underline-offset-2"
                >
                  Chính sách bảo mật
                </Link>
                .
              </span>
            </label>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <AnimatePresence>
              {status.kind === "editing" && status.error && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 text-sm text-rose-600"
                >
                  {status.error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={isSending}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              className={buttonClass(
                "dark",
                "mt-5 min-h-11 w-full cursor-pointer",
              )}
            >
              {isSending ? "Đang gửi..." : "Gửi yêu cầu tư vấn"}
            </motion.button>
            <p className="mt-3 text-center text-xs text-muted">
              Số điện thoại chỉ dùng để tiệm liên hệ tư vấn.
            </p>
            {consultZaloUrl && (
              <div className="mt-3 text-center text-sm text-muted">
                Hoặc{" "}
                <a
                  href={consultZaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline underline-offset-2"
                >
                  nhắn Zalo ngay
                </a>
              </div>
            )}
          </form>
        )}
      </motion.div>
    </div>
  );
}
