"use client";

import { signIn } from "../actions/authActions";
import { useKeptFormAction } from "../hooks/useKeptFormAction";
import { ActionMessage } from "./ActionMessage";
import { AdminField } from "./AdminField";
import { inputClass, primaryButtonClass } from "./adminStyles";

export function LoginForm() {
  const { state, isPending, handleSubmit } = useKeptFormAction(signIn);
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <AdminField label="Tên đăng nhập" htmlFor="username">
        <input
          id="username"
          name="username"
          autoComplete="username"
          required
          className={inputClass}
        />
      </AdminField>
      <AdminField label="Mật khẩu" htmlFor="password">
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </AdminField>
      <ActionMessage state={state} />
      <button type="submit" disabled={isPending} className={`${primaryButtonClass} w-full`}>
        {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}
