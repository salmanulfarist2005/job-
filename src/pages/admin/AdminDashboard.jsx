import { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { JobContext } from '../../context/JobContext';
import { SubmissionContext } from '../../context/SubmissionContext';
import { Briefcase, Users, Plus, XCircle, AlertCircle, Eye, Edit2, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const { jobs, closeJob, deleteJob } = useContext(JobContext);
  const { submissions } = useContext(SubmissionContext);
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('open');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const openJobs = jobs
    .filter(job => job.status === 'OPEN')
    .sort((a, b) => new Date(b.date) - new Date(a.date));
    
  const closedJobs = jobs
    .filter(job => job.status === 'CLOSED')
    .sort((a, b) => new Date(b.dateClosed || 0) - new Date(a.dateClosed || 0));

  const getApplicantCount = (jobTitle) =>
    submissions.filter(sub => sub.job === jobTitle).length;

  const handleCloseJob = (id, title) => {
    if (window.confirm(`Are you sure you want to close "${title}"? Candidates will no longer be able to apply.`)) {
      closeJob(id);
    }
  };

  const handleDeleteJob = (id, title) => {
    if (window.confirm(`Are you sure you want to permanently delete "${title}"? This cannot be undone.`)) {
      deleteJob(id);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
        <div className="h-64 bg-gray-200 rounded"></div>
      </div>
    );
  }

  // Reusable action cell component
  const ActionButtons = ({ job, isOpen }) => (
    <div className="flex items-center justify-end gap-3">
      <Link
        to={`/admin/jobs/${job.id}`}
        className="text-blue-500 hover:text-blue-700 transition-colors"
        title="View"
      >
        <Eye size={16} />
      </Link>
      <Link
        to={`/admin/edit-job/${job.id}`}
        className="text-indigo-500 hover:text-indigo-700 transition-colors"
        title="Edit"
      >
        <Edit2 size={16} />
      </Link>
      {isOpen && (
        <button
          onClick={() => handleCloseJob(job.id, job.title)}
          className="text-yellow-500 hover:text-yellow-700 transition-colors"
          title="Close Job"
        >
          <XCircle size={16} />
        </button>
      )}
      <button
        onClick={() => handleDeleteJob(job.id, job.title)}
        className="text-red-500 hover:text-red-700 transition-colors"
        title="Delete"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );

  // Mobile card for a single job row
  const JobCard = ({ job, isOpen }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">{job.title}</p>
          <p className="text-xs text-gray-500">{job.department}</p>
        </div>
        <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${isOpen ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
          {isOpen ? 'Open' : 'Closed'}
        </span>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
        <span>📅 {isOpen ? job.date : job.dateClosed || 'Unknown'}</span>
        <span className="bg-gray-100 border border-gray-200 text-gray-700 px-2 py-0.5 rounded-full font-medium">
          {getApplicantCount(job.title)} applicants
        </span>
      </div>
      <div className="border-t border-gray-100 pt-3">
        <ActionButtons job={job} isOpen={isOpen} />
      </div>
    </div>
  );

  const currentJobs = activeTab === 'open' ? openJobs : closedJobs;
  const isOpenTab = activeTab === 'open';

  return (
    <div>
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mr-4">
            <Briefcase size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Open Positions</p>
            <p className="text-2xl font-bold text-gray-900">{openJobs.length}</p>
          </div>
        </div>
        <div className="bg-white rounded shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-4">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Applicants</p>
            <p className="text-2xl font-bold text-gray-900">{submissions.length}</p>
          </div>
        </div>
        <div
          className="bg-white rounded shadow-sm border border-gray-200 p-6 flex items-center sm:col-span-2 lg:col-span-1 cursor-pointer hover:bg-gray-50 transition-colors group"
          onClick={() => navigate('/admin/add-job')}
        >
          <div className="w-12 h-12 bg-brand-primary text-white rounded-full flex items-center justify-center mr-4 group-hover:bg-orange-600 transition-colors">
            <Plus size={24} />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">Create New Job</p>
            <p className="text-sm font-medium text-gray-500">Publish a new opening</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow-sm border border-gray-200 rounded overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px px-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('open')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm mr-8 ${
                activeTab === 'open'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Open Jobs ({openJobs.length})
            </button>
            <button
              onClick={() => setActiveTab('closed')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'closed'
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Closed Jobs ({closedJobs.length})
            </button>
          </nav>
        </div>

        {/* Desktop Table (md and up) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {isOpenTab ? 'Date Opened' : 'Date Closed'}
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Applicants</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentJobs.length > 0 ? (
                currentJobs.map((job) => (
                  <tr key={job.id} className={`hover:bg-gray-50 ${!isOpenTab ? 'opacity-75' : ''}`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900 truncate max-w-xs">{job.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {isOpenTab ? job.date : job.dateClosed || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                        {getApplicantCount(job.title)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <ActionButtons job={job} isOpen={isOpenTab} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <AlertCircle className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-gray-500">
                      {isOpenTab ? 'No open jobs currently.' : 'No closed jobs.'}
                    </p>
                    {isOpenTab && (
                      <button
                        onClick={() => navigate('/admin/add-job')}
                        className="mt-4 text-brand-primary hover:text-orange-700 font-medium"
                      >
                        Create one now
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (below md) */}
        <div className="md:hidden p-4 space-y-3">
          {currentJobs.length > 0 ? (
            currentJobs.map((job) => (
              <JobCard key={job.id} job={job} isOpen={isOpenTab} />
            ))
          ) : (
            <div className="py-10 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-gray-400 mb-2" />
              <p className="text-gray-500 text-sm">
                {isOpenTab ? 'No open jobs currently.' : 'No closed jobs.'}
              </p>
              {isOpenTab && (
                <button
                  onClick={() => navigate('/admin/add-job')}
                  className="mt-3 text-brand-primary hover:text-orange-700 font-medium text-sm"
                >
                  Create one now
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
