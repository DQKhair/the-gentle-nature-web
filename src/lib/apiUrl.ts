/** Plain module, also read by next.config.ts: no Next.js runtime imports here. */
const DEFAULT_API_URL = "http://localhost:4000";

const trimTrailingSlashes = (url: string) => {
  let end = url.length;
  while (end > 0 && url[end - 1] === "/") end -= 1;
  return url.slice(0, end);
};

/** Base URL of the API, without a trailing slash. */
export const getApiUrl = () =>
  trimTrailingSlashes(process.env.API_URL?.trim() || DEFAULT_API_URL);
