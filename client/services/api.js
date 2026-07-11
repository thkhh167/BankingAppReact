const DEFAULT_TIMEOUT_MS = 10000;
const API_URL = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/$/, '');

let unauthorizedHandler;

export class ApiError extends Error {
  constructor(message, status = 0, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export const apiRequest = async (path, { body, token, timeout = DEFAULT_TIMEOUT_MS, ...options } = {}) => {
  if (!API_URL) {
    throw new ApiError('EXPO_PUBLIC_API_URL is not configured. Add it to client/.env and restart Expo.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      },
      body: body === undefined ? undefined : JSON.stringify(body)
    });

    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new ApiError('The server returned an unreadable response', response.status);
      }
    }

    if (!response.ok) {
      const message = data?.error?.message || 'The request could not be completed';
      if (response.status === 401 && token) unauthorizedHandler?.();
      throw new ApiError(message, response.status, data?.error);
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') throw new ApiError('The request timed out. Check your connection.');
    throw new ApiError('Unable to reach the server. Check your network and API URL.');
  } finally {
    clearTimeout(timeoutId);
  }
};
