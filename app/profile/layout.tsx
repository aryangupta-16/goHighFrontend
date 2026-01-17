'use client';

import { ReactNode } from 'react';
import { AuthGuard } from '@/app/lib/guards';

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
