import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import JobListing from './pages/JobListing';
import JobDetail from './pages/JobDetail';
import JobApplication from './pages/JobApplication';
import AddJob from './pages/admin/AddJob';
import SubmissionsListing from './pages/admin/SubmissionsListing';
import ManageJobs from './pages/admin/ManageJobs';
import SubmissionDetail from './pages/admin/SubmissionDetail';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageDepartments from './pages/admin/ManageDepartments';
import AdminJobView from './pages/admin/AdminJobView';
import JobApplicants from './pages/admin/JobApplicants';
import AdminLayout from './components/admin/AdminLayout';
import Sidebar from './components/admin/Sidebar';
import Login from './pages/admin/Login';
import Register from './pages/admin/Register';
import ProtectedRoute from './components/ProtectedRoute';

import { JobProvider } from './context/JobContext';
import { SubmissionProvider } from './context/SubmissionContext';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { DepartmentProvider } from './context/DepartmentContext';
import { ToastProvider } from './context/ToastContext';

const PublicLayout = () => {
  const { adminUser } = useContext(AuthContext);
  
  return (
    <div className="min-h-screen bg-white flex font-sans">
      {adminUser && <Sidebar isSidebarOpen={false} setIsSidebarOpen={() => {}} className="fixed z-40 hidden md:flex border-r border-gray-800" />}
      <div className={`${adminUser ? 'md:ml-64' : ''} flex flex-col flex-grow min-w-0`}>
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
      <DepartmentProvider>
        <JobProvider>
          <SubmissionProvider>
            <Router>
              <Routes>
                {/* Public Layout Routes */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<JobListing />} />
                  <Route path="/job/:id" element={<JobDetail />} />
                  <Route path="/job/:id/apply" element={<JobApplication />} />
                  <Route path="/admin/login" element={<Login />} />
                  <Route path="/admin/register" element={<Register />} />
                </Route>
                
                {/* Protected Admin Routes with Sidebar Layout */}
                <Route element={<ProtectedRoute />}>
                  <Route element={<AdminLayout />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/add-job" element={<AddJob />} />
                    <Route path="/admin/edit-job/:id" element={<AddJob />} />
                    <Route path="/admin/jobs" element={<ManageJobs />} />
                    <Route path="/admin/jobs/:id" element={<AdminJobView />} />
                    <Route path="/admin/jobs/:id/applicants" element={<JobApplicants />} />
                    <Route path="/admin/departments" element={<ManageDepartments />} />
                    <Route path="/admin/submissions" element={<SubmissionsListing />} />
                    <Route path="/admin/submissions/:id" element={<SubmissionDetail />} />
                  </Route>
                </Route>
              </Routes>
            </Router>
          </SubmissionProvider>
        </JobProvider>
      </DepartmentProvider>
        </ToastProvider>
    </AuthProvider>
  );
}

export default App;
