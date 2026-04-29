import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Download, Trash2, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { SubmissionContext } from '../../context/SubmissionContext';
import { JobContext } from '../../context/JobContext';

const PAGE_SIZE = 20;
const STATUS_OPTIONS = ['All', 'Waiting', 'Shortlisted', 'Rejected'];

const statusStyle = (status) => {
  switch (status) {
    case 'Shortlisted': return 'bg-green-100 text-green-800';
    case 'Rejected':    return 'bg-red-100 text-red-800';
    default:            return 'bg-yellow-100 text-yellow-800';
  }
};

const SubmissionsListing = () => {
  const { submissions, deleteSubmission, updateSubmissionStatus } = useContext(SubmissionContext);
  const { jobs } = useContext(JobContext);
  const navigate = useNavigate();

  const [filterStatus, setFilterStatus] = useState('All');
  const [filterJobId, setFilterJobId] = useState('All');
  const [page, setPage] = useState(1);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      deleteSubmission(id);
    }
  };

  const handleDownload = (sub) => {
    if (!sub.resumeAvailable) {
      alert('File not found. The resume may have been removed.');
      return;
    }
    const link = document.createElement('a');
    link.href = '#';
    link.download = sub.resumeFileName || `${sub.name.replace(/\s+/g, '_')}_Resume.pdf`;
    link.click();
  };

  const handleStatusChange = (id, value) => {
    updateSubmissionStatus(id, value);
  };

  // Build unique job list from submissions (mapped back to job objects)
  const jobsWithSubmissions = jobs.filter(j =>
    submissions.some(s => s.jobId?.toString() === j.id.toString())
  );

  // Filtered + sorted list
  const filtered = submissions
    .filter(s => filterStatus === 'All' || s.status === filterStatus)
    .filter(s => filterJobId === 'All' || s.jobId?.toString() === filterJobId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleStatusFilter = (status) => { setFilterStatus(status); setPage(1); };
  const handleJobFilter = (jobId) => { setFilterJobId(jobId); setPage(1); };

  const StatusDropdown = ({ sub }) => (
    <select
      value={sub.status}
      onChange={(e) => handleStatusChange(sub.id, e.target.value)}
      className={`px-2 py-1 cursor-pointer text-xs font-semibold rounded-full border-0 focus:ring-2 focus:ring-brand-primary outline-none ${statusStyle(sub.status)}`}
    >
      <option value="Waiting">Waiting</option>
      <option value="Shortlisted">Shortlisted</option>
      <option value="Rejected">Rejected</option>
    </select>
  );

  const SubCard = ({ sub }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900 truncate" title={sub.name}>{sub.name}</p>
          <p className="text-xs text-gray-500 truncate">{sub.email}</p>
          <p className="text-xs text-gray-400">{sub.mobile}</p>
        </div>
        <StatusDropdown sub={sub} />
      </div>
      <p className="text-xs text-gray-600 mb-0.5"><span className="font-medium">Job:</span> {sub.job}</p>
      <p className="text-xs text-gray-400 mb-3">Applied: {sub.date}</p>
      {sub.resumeAvailable ? (
        <button onClick={() => handleDownload(sub)} className="flex items-center text-xs text-brand-primary mb-3">
          <Download size={12} className="mr-1" />{sub.resumeFileName}
        </button>
      ) : (
        <p className="text-xs text-gray-400 italic mb-3">Resume: File not found</p>
      )}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <Link to={`/admin/submissions/${sub.id}`} className="text-brand-primary hover:text-orange-700 transition-colors"><Eye size={16} /></Link>
        <button onClick={() => handleDelete(sub.id)} className="text-red-500 hover:text-red-700 transition-colors"><Trash2 size={16} /></button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Submissions</h2>
          <p className="text-sm text-gray-500 mt-1">
            Showing {filtered.length} of {submissions.length} total
          </p>
        </div>
      </div>

      {/* Job Filter Buttons */}
      {jobsWithSubmissions.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Filter by Job</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleJobFilter('All')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filterJobId === 'All'
                  ? 'bg-gray-800 text-white border-gray-800'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-gray-600 hover:text-gray-800'
              }`}
            >
              All Jobs
            </button>
            {jobsWithSubmissions.map(job => {
              const count = submissions.filter(s => s.jobId?.toString() === job.id.toString()).length;
              const isActive = filterJobId === job.id.toString();
              return (
                <button
                  key={job.id}
                  onClick={() => handleJobFilter(job.id.toString())}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    isActive
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-brand-primary hover:text-brand-primary'
                  }`}
                >
                  {job.title}
                  <span className={`ml-1.5 ${isActive ? 'opacity-80' : 'opacity-60'}`}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Status Filter Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider self-center mr-1">Status:</p>
        {STATUS_OPTIONS.map(status => (
          <button
            key={status}
            onClick={() => handleStatusFilter(status)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filterStatus === status
                ? 'bg-brand-primary text-white border-brand-primary'
                : 'bg-white text-gray-600 border-gray-300 hover:border-brand-primary hover:text-brand-primary'
            }`}
          >
            {status}
            {status !== 'All' && (
              <span className="ml-1 opacity-70">
                ({submissions.filter(s => s.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Job</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resume</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginated.length > 0 ? paginated.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap max-w-[180px]">
                    <div className="text-sm font-medium text-gray-900 truncate" title={sub.name}>{sub.name}</div>
                    <div className="text-xs text-gray-500 truncate">{sub.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{sub.mobile || '—'}</td>
                  <td className="px-6 py-4 whitespace-nowrap max-w-[160px]">
                    <span className="text-sm text-gray-700 truncate block" title={sub.job}>{sub.job}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{sub.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {sub.resumeAvailable ? (
                      <button onClick={() => handleDownload(sub)} className="flex items-center text-xs text-brand-primary hover:text-orange-700 transition-colors" title={sub.resumeFileName}>
                        <Download size={13} className="mr-1 flex-shrink-0" />
                        <span className="truncate max-w-[110px]">{sub.resumeFileName}</span>
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400 italic">File not found</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusDropdown sub={sub} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-3">
                      <Link to={`/admin/submissions/${sub.id}`} className="text-brand-primary hover:text-orange-700 transition-colors" title="View Details">
                        <Eye size={16} />
                      </Link>
                      <button onClick={() => handleDelete(sub.id)} className="text-red-500 hover:text-red-700 transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <AlertCircle className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                    <p className="text-gray-500">No submissions found for the selected filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {paginated.length > 0 ? (
          paginated.map(sub => <SubCard key={sub.id} sub={sub} />)
        ) : (
          <div className="py-10 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-gray-300 mb-2" />
            <p className="text-gray-500 text-sm">No submissions found.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 flex-wrap gap-4">
          <p className="text-sm text-gray-500">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-8 h-8 rounded text-sm font-medium ${p === page ? 'bg-brand-primary text-white' : 'border border-gray-300 hover:bg-gray-50 text-gray-700'}`}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubmissionsListing;
