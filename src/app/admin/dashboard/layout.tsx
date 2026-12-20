import type { ReactNode } from 'react';
import AdminAuthGuard from '../../../admin/AdminAuthGuard';
import AdminLayout from '../../../admin/AdminLayout';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AdminAuthGuard>
      <AdminLayout>{children}</AdminLayout>
    </AdminAuthGuard>
  );
}
