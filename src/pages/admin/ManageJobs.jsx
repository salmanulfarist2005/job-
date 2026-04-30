import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { JobContext } from '../../context/JobContext';
import { Edit2, Trash2, Plus, Eye, XCircle, MapPin, Calendar, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/ConfirmModal';

const ManageJobs = () => {
  const { jobs, deleteJob, closeJob } = useContext(JobContext);
  const toast = useToast();
  const [confirmConfig, setConfirmConfig] = useState({ isOpen: false, type: 'danger', title: '', message: '', onConfirm: () => {} });

  const handleDelete = (id) => {
    setConfirmConfig({
      isOpen: true,
      type: 'danger',
      title: 'Delete Job Posting?',
      message: 'Are you sure you want to permanently delete this job posting? This action cannot be undone.',
      onConfirm: () => {
        deleteJob(id);
        toast.success('Job posting deleted successfully');
      }
    });
  };

  const handleClose = (id, title) => {
    setConfirmConfig({
      isOpen: true,
      type: 'warning',
      title: 'Close Job?',
      message: `Are you sure you want to close "${title}"? Candidates will no longer be able to apply.`,
      onConfirm: () => {
        closeJob(id);
        toast.success('Job closed successfully');
      }
    });
  };

  const ActionButtons = ({ job }) => (
    <div className="flex items-center gap-3">
      <Link
        to={`/admin/jobs/${job.id}`}
        className="text-blue-500 hover:text-blue-700 transition-colors"
        title="View Job"
      >
        <Eye size={16} />
      </Link>
      <Link
        to={`/admin/edit-job/${job.id}`}
        className="text-indigo-600 hover:text-indigo-900 transition-colors"
        title="Edit Job"
      >
        <Edit2 size={16} />
      </Link>
      {job.status === 'OPEN' && (
        <button
          onClick={() => handleClose(job.id, job.title)}
          className="text-yellow-500 hover:text-yellow-700 transition-colors"
          title="Close Job"
        >
          <XCircle size={16} />
        </button>
      )}
      <button
        onClick={() => handleDelete(job.id)}
        className="text-red-500 hover:text-red-700 transition-colors"
        title="Delete Job"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );

  // Mobile card for each job
  const JobCard = ({ job }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate" title={job.title}>
            {job.title}
          </p>
          <p className="text-xs text-gray-500">{job.department}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {job.status === 'OPEN' ? (
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800 whitespace-nowrap">Open</span>
          ) : (
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-200 text-gray-600 whitespace-nowrap">Closed</span>
          )}
          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-orange-100 text-orange-800 whitespace-nowrap">{job.type}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mb-3">
        {(job.city || job.country) && (
          <span className="flex items-center gap-1">
            <MapPin size={11} className="text-gray-400" />
            {[job.city, job.province, job.country].filter(Boolean).join(', ')}
          </span>
        )}
        {job.date && (
          <span className="flex items-center gap-1">
            <Calendar size={11} className="text-gray-400" />
            {job.date}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <ActionButtons job={job} />
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Manage Jobs</h2>
          <p className="text-sm text-gray-500 mt-1">Total Postings: {jobs.length}</p>
        </div>
        <Link
          to="/admin/add-job"
          className="inline-flex items-center self-start sm:self-auto bg-brand-primary text-white px-4 py-2 rounded font-medium text-sm hover:bg-orange-600 transition-colors"
        >
          <Plus size={16} className="mr-1" /> Add New Job
        </Link>
      </div>

      {/* Desktop Table (md and up) */}
      <div className="hidden md:block bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Posted</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-brand-primary truncate max-w-[200px]" title={job.title}>{job.title}</div>
                    <div className="text-xs text-gray-500">{job.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {[job.city, job.province, job.country].filter(Boolean).join(', ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {job.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-orange-100 text-orange-800">
                      {job.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {job.status === 'OPEN' ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Open</span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-200 text-gray-600">Closed</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end">
                      <ActionButtons job={job} />
                    </div>
                  </td>
                </tr>
              ))}
              {jobs.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                    No job postings found. Click "Add New Job" to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards (below md) */}
      <div className="md:hidden space-y-3">
        {jobs.length > 0 ? (
          jobs.map(job => <JobCard key={job.id} job={job} />)
        ) : (
          <div className="py-10 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-gray-300 mb-2" />
            <p className="text-gray-500 text-sm">No job postings found.</p>
            <Link to="/admin/add-job" className="mt-3 inline-block text-brand-primary text-sm font-medium">
              Create one now
            </Link>
          </div>
        )}
      </div>

      <ConfirmModal 
        {...confirmConfig} 
        onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })} 
      />
    </div>
  );
};

export default ManageJobs;
