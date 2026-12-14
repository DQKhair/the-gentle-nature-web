"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import type { ActionState } from "../types";

type FormAction = (previous: ActionState, formData: FormData) => Promise<ActionState>;

/**
 * Like `useActionState`, but the form keeps what the admin typed. React resets a form passed to `action`
 * once the action finishes, which would wipe a long product description after a validation error.
 */
export function useKeptFormAction(action: FormAction) {
  const [state, dispatch, isPending] = useActionState(action, {});
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  };
  return { state, isPending, handleSubmit };
}
