import { DashboardStats } from '../DashboardStats';

export default function DashboardStatsExample() {
  return (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold mb-4">Founder Dashboard Stats</h3>
        <DashboardStats userRole="founder" />
      </div>
      
      <div>
        <h3 className="font-semibold mb-4">Investor Dashboard Stats</h3>
        <DashboardStats userRole="investor" />
      </div>
      
      <div>
        <h3 className="font-semibold mb-4">Admin Dashboard Stats</h3>
        <DashboardStats userRole="admin" />
      </div>
    </div>
  );
}