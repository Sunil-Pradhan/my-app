'use client';

import { useURLSync } from '@/hooks/useURLSync';

export default function URLSyncProvider({ children }) {
  useURLSync();

  return children;
}
