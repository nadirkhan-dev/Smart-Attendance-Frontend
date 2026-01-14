const rawBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;

if (!rawBaseUrl) {
  throw new Error(
    "[API] VITE_API_BASE_URL is missing.\n" +
      "Fix:\n" +
      "1) Create .env.local in the SAME folder as this app's package.json\n" +
      "2) Add: VITE_API_BASE_URL=http://localhost:8000\n" +
      "3) Restart: pnpm dev\n"
  );
}

const BASE_URL = rawBaseUrl.replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, body: unknown) {
    super(`API Error ${status}`);
    this.status = status;
    this.body = body;
  }
}

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function apiFetch<T>(
  path: string,
  opts?: {
    method?: HttpMethod;
    body?: unknown;
    headers?: Record<string, string>;
    token?: string | null;
    signal?: AbortSignal;
  }
): Promise<T> {
  const safePath = path.startsWith("/") ? path : `/${path}`;

  const res = await fetch(`${BASE_URL}${safePath}`, {
    method: opts?.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(opts?.token ? { Authorization: `Bearer ${opts.token}` } : {}),
      ...(opts?.headers ?? {}),
    },
    body: opts?.body !== undefined ? JSON.stringify(opts.body) : undefined,
    signal: opts?.signal,
    credentials: "include",
  });

  const contentType = res.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? await res.json()
    : await res.text();

  if (!res.ok) throw new ApiError(res.status, data);
  return data as T;
}
