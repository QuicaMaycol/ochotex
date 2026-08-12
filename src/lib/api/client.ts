import { apiConfig } from "@/config/api";
import type { ApiItemResponse, ApiListResponse } from "@/types/api";

type RequestOptions = RequestInit & {
  path: string;
};

export async function apiFetch({ path, headers, ...init }: RequestOptions) {
  const url = new URL(path, apiConfig.publicUrl.endsWith("/") ? apiConfig.publicUrl : `${apiConfig.publicUrl}/`);

  return fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    next: init.method === "GET" ? { revalidate: 60 } : undefined,
  });
}

export async function apiFetchList<T>(path: string, init?: Omit<RequestOptions, "path">) {
  const response = await apiFetch({ path, ...init });
  return (await response.json()) as ApiListResponse<T>;
}

export async function apiFetchItem<T>(path: string, init?: Omit<RequestOptions, "path">) {
  const response = await apiFetch({ path, ...init });
  return (await response.json()) as ApiItemResponse<T>;
}
