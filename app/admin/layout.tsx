'use client';

import { ReactNode } from 'react';
import { RoleGuard } from '@/app/lib/guards';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin']}>
      {children}
    </RoleGuard>
  );
}
