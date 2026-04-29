import { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { LayoutDashboard, Briefcase, FileText, LogOut, X, Building2 } from 'lucide-react';
import logoIcon from '../../assets/icon.svg';

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen, className = '' }) => {
  const { logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Manage Jobs', path: '/admin/jobs', icon: <Briefcase size={20} /> },
    { name: 'Departments', path: '/admin/departments', icon: <Building2 size={20} /> },
    { name: 'Submissions', path: '/admin/submissions', icon: <FileText size={20} /> },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-[#0f111a] text-white w-64 flex flex-col z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} ${className}`}>
        <div className="flex items-center justify-between p-4 h-16 border-b border-gray-800">
          <Link to="/" className="flex items-center">
            <img src={logoIcon} alt="HOZTOX Logo" className="w-8 h-8 mr-2 text-white" />
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-wider">HOZTOX</span>
              <span className="text-[8px] leading-none text-brand-primary tracking-widest uppercase">Admin Panel</span>
            </div>
          </Link>
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path !== '/admin/dashboard' && location.pathname.startsWith(link.path));
              return (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center px-3 py-2.5 rounded transition-colors ${isActive ? 'bg-brand-primary text-white font-medium' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                  >
                    <span className="mr-3">{link.icon}</span>
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-3 py-2.5 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
