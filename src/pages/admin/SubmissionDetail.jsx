import { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SubmissionContext } from '../../context/SubmissionContext';
import { Download, ArrowLeft, Mail, Briefcase, Calendar, Phone, MapPin, GraduationCap, Building2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const Linkedin = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const SubmissionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSubmissionById, updateSubmissionStatus } = useContext(SubmissionContext);
  const toast = useToast();

  const submission = getSubmissionById(id);

  if (!submission) {
    return (
      <div className="py-20 text-center text-gray-500">
        <p className="mb-4">Submission not found.</p>
        <button onClick={() => navigate('/admin/submissions')} className="text-brand-primary hover:underline">
          Return to listings
        </button>
      </div>
    );
  }

  const statusStyle = (status) => {
    switch (status) {
      case 'Shortlisted': return 'bg-green-50 text-green-800 border-green-200';
      case 'Rejected':    return 'bg-red-50 text-red-800 border-red-200';
      default:            return 'bg-yellow-50 text-yellow-800 border-yellow-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10">

      {/* Back Nav */}
      <button
        onClick={() => navigate('/admin/submissions')}
        className="text-sm text-gray-500 hover:text-brand-primary flex items-center mb-4 transition-colors"
      >
        <ArrowLeft size={16} className="mr-1" /> Back to Submissions
      </button>

      <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden mb-6">

        {/* Applicant Header */}
        <div className="border-b border-gray-200 bg-gray-50 px-4 sm:px-8 py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{submission.name}</h1>
              <div className="flex flex-wrap items-center text-gray-500 mt-2 text-xs sm:text-sm gap-x-4 gap-y-1">
                <span className="flex items-center gap-1.5 min-w-0">
                  <Mail size={13} className="flex-shrink-0" />
                  <span className="truncate">{submission.email}</span>
                </span>
                {submission.mobile && (
                  <span className="flex items-center gap-1.5">
                    <Phone size={13} className="flex-shrink-0" />{submission.mobile}
                  </span>
                )}
                {submission.city && (
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="flex-shrink-0" />
                    {submission.city}{submission.province ? `, ${submission.province}` : ''}
                  </span>
                )}
              </div>
            </div>

            {/* Status Selector */}
            <div className="flex flex-col items-start sm:items-end flex-shrink-0">
              <span className="text-xs text-gray-500 font-medium mb-1">Application Status</span>
              <select
                value={submission.status}
                onChange={(e) => updateSubmissionStatus(submission.id, e.target.value)}
                className={`px-3 py-1.5 cursor-pointer text-sm font-semibold rounded-full border shadow-sm focus:ring-2 focus:ring-brand-primary outline-none ${statusStyle(submission.status)}`}
              >
                <option value="Waiting">Waiting</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-8">

          {/* Applied Position + Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 rounded p-4 border border-gray-100">
              <div className="flex items-center text-gray-400 mb-2">
                <Briefcase size={15} className="mr-2" />
                <span className="text-xs font-semibold uppercase tracking-wider">Applied Position</span>
              </div>
              <p className="font-medium text-gray-900 text-sm">{submission.job}</p>
            </div>
            <div className="bg-gray-50 rounded p-4 border border-gray-100">
              <div className="flex items-center text-gray-400 mb-2">
                <Calendar size={15} className="mr-2" />
                <span className="text-xs font-semibold uppercase tracking-wider">Application Date</span>
              </div>
              <p className="font-medium text-gray-900 text-sm">{submission.date}</p>
            </div>
          </div>

          {/* Professional Profile */}
          <div className="mb-8">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Professional Profile</h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { label: 'Current Job Title',    value: submission.currentJobTitle },
                { label: 'Experience',            value: submission.experienceYears },
                { label: 'Highest Qualification', value: submission.qualification },
                { label: 'Current Employer',      value: submission.currentEmployer },
                { label: 'Current Salary',        value: submission.currentSalary },
                { label: 'Expected Salary',       value: submission.expectedSalary },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-gray-500 mb-1">{label}</p>
                  <p className="text-sm font-medium text-gray-900">{value || 'N/A'}</p>
                </div>
              ))}
            </div>
            {submission.additionalInfo && (
              <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Additional Information</p>
                <p className="text-sm text-gray-700 leading-relaxed">{submission.additionalInfo}</p>
              </div>
            )}
          </div>

          {/* Skills */}
          {submission.skills && submission.skills.length > 0 && (
            <div className="mb-8">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Skill Set</h3>
              <div className="flex flex-wrap gap-2">
                {submission.skills.map((skill, index) => (
                  <span key={index} className="bg-orange-50 text-orange-700 text-xs px-3 py-1.5 rounded-full font-medium border border-orange-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education Timeline */}
          {submission.educations && submission.educations.length > 0 && (
            <div className="mb-8">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Education History</h3>
              <div className="space-y-5">
                {submission.educations.map((edu, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 z-10">
                        <GraduationCap size={14} />
                      </div>
                      {index !== submission.educations.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="pb-4 min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">{edu.degree} in {edu.major}</h4>
                      <p className="text-xs sm:text-sm text-brand-primary font-medium mt-0.5">{edu.institute}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {edu.startMonth} {edu.startYear} – {edu.isPursuing ? 'Present' : `${edu.endMonth} ${edu.endYear}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience Timeline */}
          {submission.experiences && submission.experiences.length > 0 && (
            <div className="mb-8">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Work Experience</h3>
              <div className="space-y-5">
                {submission.experiences.map((exp, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-sm z-10">
                        <Building2 size={14} />
                      </div>
                      {index !== submission.experiences.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="pb-4 flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">{exp.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-700 font-medium mt-0.5">{exp.company}</p>
                      <p className="text-xs text-gray-500 mt-1 mb-2 font-medium">
                        {exp.startMonth} {exp.startYear} – {exp.isCurrent ? 'Present' : `${exp.endMonth} ${exp.endYear}`}
                      </p>
                      {exp.summary && (
                        <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded border border-gray-100">
                          {exp.summary}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LinkedIn */}
          {submission.linkedin && (
            <div className="mb-8">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Social Links</h3>
              <a
                href={`https://${submission.linkedin.replace(/^https?:\/\//, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-brand-primary hover:text-orange-800 transition-colors group"
              >
                <div className="w-8 h-8 rounded bg-orange-50 text-brand-primary flex items-center justify-center mr-3 group-hover:bg-orange-100 transition-colors flex-shrink-0">
                  <Linkedin size={16} />
                </div>
                <span className="text-sm font-medium underline break-all">{submission.linkedin}</span>
              </a>
            </div>
          )}

          {/* Resume Download */}
          <div className="mt-6">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Attachment</h3>
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded bg-gray-50">
              <div className="flex items-center min-w-0 mr-3">
                <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="font-bold text-xs">PDF</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {submission.resumeFileName || `${submission.name.replace(/\s+/g, '_')}_Resume.pdf`}
                  </p>
                  <p className="text-xs text-gray-500">Resume</p>
                </div>
              </div>
              <button
                onClick={() => toast.info('Starting resume download...')}
                className="flex-shrink-0 flex items-center text-sm font-medium text-brand-primary hover:text-orange-800 bg-white border border-gray-300 px-3 py-1.5 rounded shadow-sm hover:shadow transition-all"
              >
                <Download size={15} className="mr-1.5 hidden sm:block" />
                Download
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SubmissionDetail;
