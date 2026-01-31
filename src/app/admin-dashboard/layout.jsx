import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Fixed width */}
      <Sidebar />

      {/* Main Content Area - Offset by sidebar width */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <DashboardHeader />

        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
