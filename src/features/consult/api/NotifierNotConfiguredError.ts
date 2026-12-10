/** Thrown when the selected channel has no credentials, so the route can answer 503 instead of 502. */
export class NotifierNotConfiguredError extends Error {
  constructor(missingVariables: string) {
    super(`${missingVariables} is not set`);
  }
}
