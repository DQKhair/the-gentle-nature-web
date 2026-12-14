/*
 * Server-side access to the NestJS API (the-gentle-nature-api). API_URL is server only: the browser reaches
 * the public endpoints through the same-origin rewrites in next.config.ts, never through this module.
 */
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { connection } from "next/server";
import { getApiUrl } from "./apiUrl";

/** A response from the API with a status outside 2xx. `message` is the API's text, ready to show. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** The API could not be reached at all (stopped, wrong API_URL, network down). */
export class ApiUnavailableError extends Error {
  constructor(url: string, options: { cause: unknown }) {
    super(`The API at ${url} is not reachable`, options);
    this.name = "ApiUnavailableError";
  }
}

type ErrorBody = { message?: string | string[] };

const FALLBACK_ERROR = "Máy chủ chưa xử lý được yêu cầu, bạn thử lại sau nhé";

export const isBuildPhase = () => process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;

/**
 * Storefront reads go through this. During `next build` the API may not be running yet, for example when the
 * Docker image is built before the API container starts. The page is then rendered on request instead of
 * failing the build: `connection()` tells Next.js it needs request time. At run time errors pass through.
 */
export async function renderWithApi<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiUnavailableError && isBuildPhase()) {
      console.warn(`${error.message} during the build: the page will render on request.`);
      await connection();
    }
    throw error;
  }
}

/** Nest answers `{ message }` with a string, or a list of validation problems. */
async function readErrorMessage(response: Response): Promise<string> {
  const body: ErrorBody = await response.json().catch(() => ({}));
  if (Array.isArray(body.message)) return body.message.join("; ");
  return body.message || FALLBACK_ERROR;
}

/**
 * Calls the API and returns the parsed JSON body, or `undefined` for 204.
 * Throws `ApiUnavailableError` when the API cannot be reached and `ApiError` for other statuses.
 * `init.next` controls caching as in any server-side fetch.
 */
export async function fetchApi<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiUrl()}${path}`;
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch (cause) {
    throw new ApiUnavailableError(url, { cause });
  }
  if (!response.ok) throw new ApiError(response.status, await readErrorMessage(response));
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
