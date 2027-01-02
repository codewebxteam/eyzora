import DashboardOverview from '../../components/admin/dashboard/DashboardOverview';
import MediaSyncBanner from '../../components/admin/website/MediaSyncBanner';

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <MediaSyncBanner />
      <DashboardOverview />
    </div>
  );
}
