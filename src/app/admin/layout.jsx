import AdminGuard from '../../components/admin/AdminGuard';
import AdminShell from '../../components/admin/AdminShell';
import { requireAdminSession } from '../../lib/dal';

export const metadata = {
  title: 'Admin Panel',
};

export default async function AdminLayout({ children }) {
  await requireAdminSession();

  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
