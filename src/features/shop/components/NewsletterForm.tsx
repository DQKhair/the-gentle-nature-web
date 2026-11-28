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
      <label htmlFor="email" className="font-semibold text-ink">
        Nhận ưu đãi qua email
      </label>
      <div className="mt-3 flex gap-2">
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email của bạn"
          className="w-full rounded-full bg-ink/5 px-4 py-2.5 text-ink outline-none transition placeholder:text-muted/60 focus:bg-ink/10"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={SPRING_SNAPPY}
          className="cursor-pointer rounded-full bg-sun px-5 font-semibold text-ink"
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
            className="mt-3 text-xs text-leaf"
          >
            Đã đăng ký ưu đãi cho {submittedEmail}. Cảm ơn bạn!
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
