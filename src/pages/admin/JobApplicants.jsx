import { useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SubmissionContext } from '../../context/SubmissionContext';
import { JobContext } from '../../context/JobContext';
import { Eye, Download, Trash2, ArrowLeft, ChevronLeft, ChevronRight, AlertCircle, Users } from 'lucide-react';

const PAGE_SIZE = 20;
const STATUS_OPTIONS = ['All', 'Waiting', 'Shortlisted', 'Rejected'];

const statusStyle = (status) => {
  switch (status) {
    case 'Shortlisted': return 'bg-green-100 text-green-800';
    case 'Rejected':    return 'bg-red-100 text-red-800';
    default:            return 'bg-yellow-100 text-yellow-800';
  }
};

const JobApplicants = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById } = useContext(JobContext);
  const { getSubmissionsByJobId, updateSubmissionStatus, deleteSubmission } = useContext(SubmissionContext);

  const job = getJobById(id);
  const allApplicants = getSubmissionsByJobId(id);

  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);

  if (!job) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Job not found.</p>
        <Link to="/admin/jobs" className="text-brand-primary hover:underline mt-2 inline-block">Back to Jobs</Link>
      </div>
    );
  }

  const handleDelete = (subId) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteSubmission(subId);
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

  const filtered = allApplicants
    .filter(s => filterStatus === 'All' || s.status === filterStatus);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilter = (status) => { setFilterStatus(status); setPage(1); };

  const StatusDropdown = ({ sub }) => (
    <select
      value={sub.status}
      onChange={(e) => updateSubmissionStatus(sub.id, e.target.value)}
      className={`px-2 py-1 cursor-pointer text-xs font-semibold rounded-full border-0 focus:ring-2 focus:ring-brand-primary outline-none ${statusStyle(sub.status)}`}
    >
      <option value="Waiting">Waiting</option>
      <option value="Shortlisted">Shortlisted</option>
      <option value="Rejected">Rejected</option>
    </select>
  );

  // Mobile card
  const ApplicantCard = ({ sub }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate" title={sub.name}>{sub.name}</p>
          <p className="text-xs text-gray-500 truncate">{sub.email}</p>
          <p className="text-xs text-gray-400">{sub.mobile}</p>
        </div>
        <StatusDropdown sub={sub} />
      </div>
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
      
      {/* Header */}
      <button onClick={() => navigate(`/admin/jobs/${id}`)} className="flex items-center text-sm text-gray-500 hover:text-gray-800 transition-colors mb-6">
        <ArrowLeft size={16} className="mr-1" /> Back to Job View
      </button>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Applicants</h2>
          <p className="text-sm text-gray-500 mt-1">
            <span className="font-medium text-brand-primary">{job.title}</span>
            {' · '}{job.department}
            {' · '}
            <span className={`font-medium ${job.status === 'OPEN' ? 'text-green-600' : 'text-gray-400'}`}>{job.status}</span>
          </p>
        </div>
        <div className="flex items-center bg-orange-50 border border-orange-200 rounded-lg px-4 py-2 text-sm">
          <Users size={16} className="text-brand-primary mr-2" />
          <span className="font-semibold text-gray-800">{allApplicants.length}</span>
          <span className="text-gray-500 ml-1">total applicants</span>
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex gap-2 flex-wrap mb-6">
        {STATUS_OPTIONS.map(status => (
          <button
            key={status}
            onClick={() => handleFilter(status)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filterStatus === status
                ? 'bg-brand-primary text-white border-brand-primary'
                : 'bg-white text-gray-600 border-gray-300 hover:border-brand-primary hover:text-brand-primary'
            }`}
          >
            {status}
            {status !== 'All' && (
              <span className="ml-1 opacity-70">
                ({allApplicants.filter(s => s.status === status).length})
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Applied</th>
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{sub.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {sub.resumeAvailable ? (
                      <button onClick={() => handleDownload(sub)} className="flex items-center text-xs text-brand-primary hover:text-orange-700 transition-colors" title={sub.resumeFileName}>
                        <Download size={13} className="mr-1 flex-shrink-0" />
                        <span className="truncate max-w-[120px]">{sub.resumeFileName}</span>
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
                      <Link to={`/admin/submissions/${sub.id}`} className="text-brand-primary hover:text-orange-700 transition-colors" title="View Details"><Eye size={16} /></Link>
                      <button onClick={() => handleDelete(sub.id)} className="text-red-500 hover:text-red-700 transition-colors" title="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <AlertCircle className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                    <p className="text-gray-500">
                      {allApplicants.length === 0 ? 'No applications yet.' : `No applicants with "${filterStatus}" status.`}
                    </p>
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
          paginated.map(sub => <ApplicantCard key={sub.id} sub={sub} />)
        ) : (
          <div className="py-10 text-center">
            <AlertCircle className="mx-auto h-8 w-8 text-gray-300 mb-2" />
            <p className="text-gray-500 text-sm">
              {allApplicants.length === 0 ? 'No applications yet.' : 'No applicants match the filter.'}
            </p>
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

export default JobApplicants;
