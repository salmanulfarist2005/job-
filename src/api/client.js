const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const buildUrl = (path) => {
  if (path.startsWith('http')) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
};

export const apiRequest = async (path, options = {}) => {
  const response = await fetch(buildUrl(path), {
    credentials: 'include',
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      (typeof payload === 'object' && payload?.detail) ||
      (typeof payload === 'string' && payload) ||
      'Request failed.';
    throw new Error(message);
  }

  return payload;
};

export { API_BASE_URL };
