'use client';

import { ReactNode } from 'react';
import { AdminLayout } from '@/app/components/admin/AdminLayout';
import { RoleGuard } from '@/app/lib/guards';

export default function AdminPageLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['admin']} fallbackUrl="/">
      <AdminLayout>{children}</AdminLayout>
    </RoleGuard>
  );
}
