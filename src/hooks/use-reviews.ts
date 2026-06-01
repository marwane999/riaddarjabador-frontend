'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api-client';
import type { Review } from '@/types';

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.reviews.list()
      .then(setReviews)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { reviews, loading };
}
