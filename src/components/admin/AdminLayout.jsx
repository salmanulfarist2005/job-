import { useState, useContext } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { adminUser } = useContext(AuthContext);
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Manage Jobs', path: '/admin/jobs' },
    { name: 'Departments', path: '/admin/departments' },
    { name: 'Submissions', path: '/admin/submissions' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} className="md:relative" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 flex flex-col z-10 shadow-sm">
          {/* Main topbar row */}
          <div className="h-16 flex items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                className="text-gray-500 hover:text-gray-900 focus:outline-none md:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu size={24} />
              </button>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
                {navLinks.find(l => location.pathname === l.path || (l.path !== '/admin/dashboard' && location.pathname.startsWith(l.path)))?.name || 'Admin Dashboard'}
              </h1>
            </div>

            <div className="flex items-center">
              <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 border border-gray-200">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-bold mr-2">
                  {adminUser?.username?.charAt(0).toUpperCase() || 'A'}
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">{adminUser?.username || 'Admin'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;
