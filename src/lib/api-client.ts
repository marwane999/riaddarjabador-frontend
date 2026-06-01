const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'An error occurred' }));
    throw new Error(error.detail || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  rooms: {
    list: () => fetchAPI<any[]>('/rooms'),
    get: (slug: string) => fetchAPI<any>(`/rooms/${slug}`),
    availability: (slug: string, checkIn: string, checkOut: string) =>
      fetchAPI<any>(`/rooms/${slug}/availability?check_in=${checkIn}&check_out=${checkOut}`),
  },
  bookings: {
    create: (data: any) =>
      fetchAPI<any>('/bookings', { method: 'POST', body: JSON.stringify(data) }),
    get: (id: string) => fetchAPI<any>(`/bookings/${id}`),
  },
  contact: {
    send: (data: any) =>
      fetchAPI<any>('/contact', { method: 'POST', body: JSON.stringify(data) }),
  },
  reviews: {
    list: () => fetchAPI<any[]>('/reviews'),
  },
  gallery: {
    list: () => fetchAPI<any[]>('/gallery'),
  },
  auth: {
    login: (email: string, password: string) =>
      fetchAPI<any>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
  },
};
