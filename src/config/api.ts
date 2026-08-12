const fallbackApiUrl = "http://localhost:8080/api";

export const apiConfig = {
  publicUrl: process.env.NEXT_PUBLIC_API_URL ?? fallbackApiUrl,
  internalUrl: process.env.API_INTERNAL_URL ?? fallbackApiUrl,
} as const;
