import type { ReactNode } from "react";
import { hintClass, labelClass } from "./adminStyles";

type AdminFieldProps = {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
};

/** A label, the field itself and an optional hint below it. */
export function AdminField({ label, htmlFor, hint, children }: AdminFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && <p className={hintClass}>{hint}</p>}
    </div>
  );
}
