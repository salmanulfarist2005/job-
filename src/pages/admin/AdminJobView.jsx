import { useContext } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { JobContext } from '../../context/JobContext';
import { SubmissionContext } from '../../context/SubmissionContext';
import { Edit2, ArrowLeft, XCircle, Trash2, MapPin, Calendar, Briefcase, Building2, Tag, Users } from 'lucide-react';

const richTextClass = "text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>li]:mb-1";

const AdminJobView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getJobById, closeJob, deleteJob } = useContext(JobContext);
  const { getSubmissionsByJobId } = useContext(SubmissionContext);

  const job = getJobById(id);
  const applicants = getSubmissionsByJobId(id);

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg">Job not found.</p>
        <Link to="/admin/jobs" className="mt-4 inline-block text-brand-primary hover:underline">Back to Manage Jobs</Link>
      </div>
    );
  }

  const handleClose = () => {
    if (window.confirm(`Are you sure you want to close "${job.title}"?`)) {
      closeJob(id);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to permanently delete this job? This cannot be undone.')) {
      deleteJob(id);
      navigate('/admin/jobs');
    }
  };

  const ContentSection = ({ title, html }) => {
    if (!html) return null;
    return (
      <div className="mb-8">
        <h3 className="text-base font-bold text-gray-900 mb-3 pb-1 border-b border-gray-100">{title}</h3>
        <div className={richTextClass} dangerouslySetInnerHTML={{ __html: html }}></div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10">

      {/* Back Nav */}
      <button
        onClick={() => navigate('/admin/jobs')}
        className="flex items-center text-sm text-gray-500 hover:text-gray-800 transition-colors mb-4"
      >
        <ArrowLeft size={16} className="mr-1" /> Back to Manage Jobs
      </button>

      {/* Action Buttons — wrap naturally on mobile */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Link
          to={`/admin/jobs/${job.id}/applicants`}
          className="flex items-center px-3 py-1.5 border border-blue-300 text-blue-600 hover:bg-blue-50 text-xs sm:text-sm font-medium rounded transition-colors"
        >
          <Users size={14} className="mr-1.5" /> View Applicants
          {applicants.length > 0 && (
            <span className="ml-1.5 bg-blue-100 text-blue-700 text-xs font-bold px-1.5 py-0.5 rounded-full">{applicants.length}</span>
          )}
        </Link>
        {job.status === 'OPEN' && (
          <button
            onClick={handleClose}
            className="flex items-center px-3 py-1.5 border border-yellow-400 text-yellow-600 hover:bg-yellow-50 text-xs sm:text-sm font-medium rounded transition-colors"
          >
            <XCircle size={14} className="mr-1.5" /> Close Job
          </button>
        )}
        <Link
          to={`/admin/edit-job/${job.id}`}
          className="flex items-center px-3 py-1.5 bg-brand-primary text-white hover:bg-orange-600 text-xs sm:text-sm font-medium rounded transition-colors"
        >
          <Edit2 size={14} className="mr-1.5" /> Edit Job
        </Link>
        <button
          onClick={handleDelete}
          className="flex items-center px-3 py-1.5 border border-red-300 text-red-500 hover:bg-red-50 text-xs sm:text-sm font-medium rounded transition-colors"
        >
          <Trash2 size={14} className="mr-1.5" /> Delete
        </button>
      </div>

      {/* Two-column grid: sidebar on top on mobile, right on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Sidebar — order-first on mobile, last column on lg */}
        <div className="order-first lg:order-last space-y-4">

          {/* Job Info card */}
          <div className="bg-white border border-gray-200 rounded shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Job Information</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Location</p>
                  <p className="text-sm font-medium text-gray-800">{[job.city, job.province, job.country].filter(Boolean).join(', ')}</p>
                  {job.postalCode && <p className="text-xs text-gray-400">{job.postalCode}</p>}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={15} className="text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Date Opened</p>
                  <p className="text-sm font-medium text-gray-800">{job.date}</p>
                  {job.dateClosed && <p className="text-xs text-gray-400">Closed: {job.dateClosed}</p>}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase size={15} className="text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Job Type</p>
                  <p className="text-sm font-medium text-gray-800">{job.type}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 size={15} className="text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Industry</p>
                  <p className="text-sm font-medium text-gray-800">{job.industry}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Tag size={15} className="text-brand-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Experience Required</p>
                  <p className="text-sm font-medium text-gray-800">{job.experience}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          {job.skills && job.skills.length > 0 && (
            <div className="bg-white border border-gray-200 rounded shadow-sm p-5">
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, idx) => (
                  <span key={idx} className="bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1.5 rounded-full border border-orange-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Public Link */}
          <div className="bg-white border border-gray-200 rounded shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Public Listing</h3>
            {job.status === 'OPEN' ? (
              <Link
                to={`/job/${job.id}`}
                target="_blank"
                className="block text-center w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded transition-colors"
              >
                View as Candidate ↗
              </Link>
            ) : (
              <p className="text-sm text-gray-400 text-center">This job is closed and not publicly visible.</p>
            )}
          </div>
        </div>

        {/* Main Content — 2 cols on lg, below sidebar on mobile */}
        <div className="order-last lg:order-first lg:col-span-2 bg-white border border-gray-200 rounded shadow-sm p-4 sm:p-8">

          {/* Job Title & Status */}
          <div className="mb-6 pb-6 border-b border-gray-100">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">{job.title}</h1>
                <p className="text-sm text-gray-500 mt-1">{job.department}</p>
              </div>
              <span className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-full ${job.status === 'OPEN' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                {job.status}
              </span>
            </div>
          </div>

          {/* Rich Text Sections */}
          <ContentSection title="Job Description" html={job.description} />
          <ContentSection title="What This Role Exists to Do" html={job.roleExistsToDo} />
          <ContentSection title="What You Will Own" html={job.whatYouWillOwn} />
          <ContentSection title="What You Will NOT Own" html={job.whatYouWillNotOwn} />
          <ContentSection title="Requirements" html={job.requirements} />
          <ContentSection title="Mindset" html={job.mindset} />
          <ContentSection title="What We Are Not Looking For" html={job.whatWeAreNotLookingFor} />
          <ContentSection title="Benefits" html={job.benefits} />
        </div>

      </div>
    </div>
  );
};

export default AdminJobView;
