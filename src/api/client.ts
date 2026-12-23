const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";
const TOKEN_KEY = "busgo_token";

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let message =
      res.status === 403
        ? "Access denied (403). Your session may have expired or your account does not have permission for this action."
        : res.status === 401
          ? "Please log in to continue (401)."
          : `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.fieldErrors && typeof body.fieldErrors === "object") {
        const details = Object.entries(body.fieldErrors)
          .map(([field, err]) => `${field}: ${String(err)}`)
          .join(", ");
        if (details) {
          message = details;
        } else if (body?.message) {
          message = body.message;
        }
      } else if (body?.message) {
        message = body.message;
      }
    } catch {
      // ignore non-json error body
    }
    throw new Error(message);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}
