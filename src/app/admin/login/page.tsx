import type { Metadata } from 'next';
import AdminLogin from '../../../admin/AdminLogin';

export const metadata: Metadata = {
  title: 'Admin Sign In | KSquared',
};

export default function Page() {
  return <AdminLogin />;
}
