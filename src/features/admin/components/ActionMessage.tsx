import type { ActionState } from "../types";

/** The result of a Server Action under its form, announced to screen readers. */
export function ActionMessage({ state }: { state: ActionState }) {
  if (state.error)
    return (
      <p role="alert" className="text-sm font-medium text-red-700">
        {state.error}
      </p>
    );
  if (state.success)
    return (
      <p role="status" className="text-sm font-medium text-leaf">
        {state.success}
      </p>
    );
  return null;
}
