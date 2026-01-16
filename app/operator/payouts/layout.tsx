'use client';

import { ReactNode } from 'react';
import { RoleGuard } from '@/app/lib/guards';

export default function OperatorPayoutsLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['operator']}>
      {children}
    </RoleGuard>
  );
}
