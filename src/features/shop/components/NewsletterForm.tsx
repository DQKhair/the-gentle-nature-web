"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { SPRING_SNAPPY } from "../motion";

/** Footer email signup form with animated confirmation feedback. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <form className="text-sm" onSubmit={handleSubmit}>
      <label htmlFor="email" className="font-semibold text-white">
        Nhận ưu đãi qua email
      </label>
      <p className="mt-2 text-white/65">
        Thông tin sản phẩm mới và ưu đãi dành riêng cho bạn.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email của bạn"
          className="w-full min-w-0 rounded-full bg-white/10 px-4 py-3 text-base text-white outline-none ring-1 ring-white/15 transition placeholder:text-white/45 focus:bg-white/15 focus:ring-sun sm:text-sm"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_SNAPPY}
          className="shrink-0 cursor-pointer rounded-full bg-sun px-5 font-semibold text-ink"
        >
          Gửi
        </motion.button>
      </div>
      <AnimatePresence>
        {submittedEmail && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={SPRING_SNAPPY}
            className="mt-3 text-xs text-sun"
          >
            Đã đăng ký ưu đãi cho {submittedEmail}. Cảm ơn bạn!
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
