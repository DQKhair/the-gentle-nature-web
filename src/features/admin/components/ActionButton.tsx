"use client";

import { useActionState, type ReactNode } from "react";
import type { ActionState } from "../types";
import { ActionMessage } from "./ActionMessage";

type ActionButtonProps = {
  action: (previous: ActionState, formData: FormData) => Promise<ActionState>;
  /** Hidden fields sent with the action, for example the product id. */
  fields: Record<string, string>;
  className: string;
  children: ReactNode;
  /** Asked before the action runs, for destructive actions. */
  confirmMessage?: string;
  label?: string;
};

/** A one-button form for a single action (delete, restore, move), with its result shown next to it. */
export function ActionButton({
  action,
  fields,
  className,
  children,
  confirmMessage,
  label,
}: ActionButtonProps) {
  const [state, formAction, isPending] = useActionState(action, {});
  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (confirmMessage && !window.confirm(confirmMessage)) event.preventDefault();
      }}
      className="inline-flex flex-col gap-1"
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <button type="submit" disabled={isPending} aria-label={label} className={className}>
        {children}
      </button>
      <ActionMessage state={state} />
    </form>
  );
}
