import type { Remote, Validator } from "@/types/contract";
export async function request<T, B = never>(
  path: string,
  validate: Validator<T>,
  signal: AbortSignal,
  submission?: { value: B; parse: Validator<B> },
): Promise<Remote<T>> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !path)
    return { state: "error", message: "Service not configured" };
  try {
    const url = new URL(path, base);
    if (url.origin !== new URL(base).origin) throw Error();
    const response = await fetch(url, {
      signal,
      credentials: "omit",
      ...(submission
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(submission.parse(submission.value)),
          }
        : {}),
    });
    if (!response.ok) throw Error();
    return { state: "ready", value: validate(await response.json()) };
  } catch {
    return signal.aborted
      ? { state: "idle" }
      : { state: "error", message: "Request failed. Please try again." };
  }
}
