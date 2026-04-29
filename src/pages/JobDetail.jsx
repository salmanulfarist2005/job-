import { useState, useEffect, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { Share2 } from 'lucide-react';

const Facebook  = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Twitter   = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const Linkedin  = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Whatsapp  = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>;
const Telegram  = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;

const JobDetailHero = ({ title, location, date, jobId, jobType }) => {
  const pageUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`Check out this job opening: ${title} at Hoztox Technologies`);

  const shareLinks = {
    facebook:  `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
    twitter:   `https://twitter.com/intent/tweet?url=${pageUrl}&text=${shareText}`,
    linkedin:  `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`,
    whatsapp:  `https://api.whatsapp.com/send?text=${shareText}%20${pageUrl}`,
    telegram:  `https://t.me/share/url?url=${pageUrl}&text=${shareText}`,
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(`Job Opening: ${title}`);
    const body = encodeURIComponent(`Hi,\n\nI thought you might be interested in this job opening at Hoztox Technologies:\n\n${title}\n${window.location.href}\n\nBest regards`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const openShare = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=500');
  };

  return (
    <div className="relative bg-[#0f111a] text-white py-16 px-8 text-center overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/40 via-[#0f111a] to-[#0f111a]"></div>
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-sm font-semibold tracking-wide text-gray-400 mb-2">
          HOZTOX Technologies | {jobType || 'Full time'}
        </p>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-gray-400 text-sm mb-8">
          {location} | Posted on {date}
        </p>
        <div className="flex gap-4 mb-8">
          <Link to={`/job/${jobId}/apply`} className="bg-brand-primary hover:bg-orange-600 text-white font-medium py-2 px-6 rounded transition-colors text-sm">
            I'm interested
          </Link>
          <button
            onClick={handleEmailShare}
            className="border border-gray-600 hover:border-white text-white font-medium py-2 px-6 rounded transition-colors text-sm"
          >
            Share via email
          </button>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-3">Share this job with your network</span>
          <div className="flex items-center space-x-3 text-gray-400">
            <button onClick={() => openShare(shareLinks.facebook)} className="hover:text-white border border-gray-600 rounded-full p-2 hover:border-white transition-colors"><Facebook size={16} /></button>
            <button onClick={() => openShare(shareLinks.twitter)} className="hover:text-white border border-gray-600 rounded-full p-2 hover:border-white transition-colors"><Twitter size={16} /></button>
            <button onClick={() => openShare(shareLinks.linkedin)} className="hover:text-white border border-gray-600 rounded-full p-2 hover:border-white transition-colors"><Linkedin size={16} /></button>
            <button onClick={() => openShare(shareLinks.whatsapp)} className="hover:text-white border border-gray-600 rounded-full p-2 hover:border-white transition-colors"><Whatsapp size={16} /></button>
            <button onClick={() => openShare(shareLinks.telegram)} className="hover:text-white border border-gray-600 rounded-full p-2 hover:border-white transition-colors"><Telegram size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const data = await apiRequest(`/api/jobs/${id}/`);
        // Map API response to UI fields
        setJob({
          id: String(data.id),
          title: data.title,
          department: data.department_name || '',
          city: data.city,
          province: data.province,
          country: data.country,
          postalCode: data.postal_code || '',
          experience: data.work_experience || '',
          type: data.job_type || '',
          industry: data.industry || '',
          date: data.date_opened || '',
          status: data.status || 'OPEN',
          dateClosed: data.date_closed || null,
          description: data.description || '',
          roleExistsToDo: data.role_purpose || '',
          whatYouWillOwn: data.will_own || '',
          whatYouWillNotOwn: data.will_not_own || '',
          requirements: data.requirements || '',
          mindset: data.mindset || '',
          whatWeAreNotLookingFor: data.not_looking_for || '',
          benefits: data.benefits || '',
          skills: data.skills || [],
        });
      } catch (err) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="py-24 text-center text-gray-400 text-sm">
        Loading...
      </div>
    );
  }

  // Not found
  if (notFound || !job) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Job Not Found</h2>
        <p className="text-gray-500 mb-6">This job posting doesn't exist or may have been removed.</p>
        <Link to="/" className="bg-brand-primary hover:bg-orange-600 text-white font-medium py-2 px-6 rounded transition-colors text-sm">
          Back to all jobs
        </Link>
      </div>
    );
  }

  // Closed job
  if (job.status === 'CLOSED') {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Position Closed</h2>
        <p className="text-gray-500 mb-2">
          <span className="font-medium text-gray-700">{job.title}</span> is no longer accepting applications.
        </p>
        <p className="text-gray-400 text-sm mb-6">This position was closed on {job.dateClosed || 'a previous date'}.</p>
        <Link to="/" className="bg-brand-primary hover:bg-orange-600 text-white font-medium py-2 px-6 rounded transition-colors text-sm">
          View open positions
        </Link>
      </div>
    );
  }

  return (
    <div>
      <JobDetailHero
        title={job.title}
        location={`${job.city ? job.city + ', ' : ''}${job.country || ''}`}
        date={job.date}
        jobId={job.id}
        jobType={job.type}
      />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-brand-primary border-b border-gray-200">
        <Link to="/" className="hover:underline">Job listing</Link> <span className="text-gray-400 mx-1">&gt;</span>
        <span className="text-gray-500">Job details</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-12">
        {/* Main Job Description */}
        <div className="flex-1 min-w-0 text-gray-700 text-sm leading-relaxed space-y-6">

          {job.description && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Job Description</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.description }}></div>
            </section>
          )}

          {job.roleExistsToDo && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What This Role Exists to Do</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.roleExistsToDo }}></div>
            </section>
          )}

          {job.whatYouWillOwn && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What You Will Own</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.whatYouWillOwn }}></div>
            </section>
          )}

          {job.whatYouWillNotOwn && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What You Will NOT Own</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.whatYouWillNotOwn }}></div>
            </section>
          )}

          {job.requirements && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Requirements</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.requirements }}></div>
            </section>
          )}

          {job.mindset && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Mindset</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.mindset }}></div>
            </section>
          )}

          {job.whatWeAreNotLookingFor && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What We Are Not Looking For</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.whatWeAreNotLookingFor }}></div>
            </section>
          )}

          {job.benefits && (
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Benefits</h3>
              <div className="mb-4 text-gray-700 leading-relaxed break-words [&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:mb-4 [&>h2]:text-xl [&>h2]:font-bold [&>h2]:mb-4 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mb-3" dangerouslySetInnerHTML={{ __html: job.benefits }}></div>
            </section>
          )}

          <div className="pt-6 hidden md:block">
            <Link to={`/job/${job.id}/apply`} className="bg-brand-primary hover:bg-orange-600 text-white font-medium py-3 px-8 rounded transition-colors inline-block">
              I'm interested
            </Link>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-72 bg-gray-50 p-6 rounded border border-gray-200 self-start">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Job Information</h3>
          <div className="space-y-4 text-sm">
            {job.department && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Department Name</p>
                <p className="font-medium text-[#1a237e]">{job.department}</p>
              </div>
            )}
            {job.experience && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Work Experience</p>
                <p className="font-medium text-[#1a237e]">{job.experience}</p>
              </div>
            )}
            {job.date && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Date Opened</p>
                <p className="font-medium text-[#1a237e]">{job.date}</p>
              </div>
            )}
            {job.type && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Job Type</p>
                <p className="font-medium text-[#1a237e]">{job.type}</p>
              </div>
            )}
            {job.industry && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Industry</p>
                <p className="font-medium text-[#1a237e]">{job.industry}</p>
              </div>
            )}
            {job.skills && job.skills.length > 0 && (
              <div>
                <p className="text-gray-500 text-sm mb-2">Required Skills</p>
                <div className="flex flex-wrap items-center gap-2">
                  {job.skills.map((skill, idx) => (
                    <span key={idx} className="bg-[#e2e8f0] text-[#1e293b] text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 font-medium max-w-full truncate border border-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0"></span>
                      <span className="truncate">{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {job.city && (
              <div>
                <p className="text-gray-500 text-sm mb-1">City</p>
                <p className="font-medium text-[#1a237e]">{job.city}</p>
              </div>
            )}
            {job.province && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Province</p>
                <p className="font-medium text-[#1a237e]">{job.province}</p>
              </div>
            )}
            {job.country && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Country</p>
                <p className="font-medium text-[#1a237e]">{job.country}</p>
              </div>
            )}
            {job.postalCode && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Postal Code</p>
                <p className="font-medium text-[#1a237e]">{job.postalCode}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Apply Button */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:hidden">
        <Link to={`/job/${job.id}/apply`} className="bg-brand-primary hover:bg-orange-600 w-full text-center text-white font-medium py-3 px-8 rounded transition-colors inline-block shadow-md">
          I'm interested
        </Link>
      </div>
    </div>
  );
};

export default JobDetail;