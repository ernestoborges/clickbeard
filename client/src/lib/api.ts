export const parseResponseBody = async <T>(
  response: Response,
): Promise<T | { message: string } | null> => {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json().catch(() => null);
  }

  const text = await response.text().catch(() => "");
  if (!text) {
    return null;
  }

  return { message: text };
};

export const getApiErrorMessage = (data: unknown, fallback: string) => {
  if (!data || typeof data !== "object") {
    return fallback;
  }

  const message = (data as { message?: unknown }).message;
  if (typeof message === "string") {
    return message;
  }

  if (Array.isArray(message)) {
    const messages = message.filter(
      (item): item is string => typeof item === "string",
    );

    if (messages.length > 0) {
      return messages.join(", ");
    }
  }

  return fallback;
};
