'use client';

import { ReactNode } from 'react';
import { RoleGuard } from '@/app/lib/guards';

export default function OperatorInventoryLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['operator']}>
      {children}
    </RoleGuard>
  );
}
