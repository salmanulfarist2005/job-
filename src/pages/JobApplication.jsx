import { useState, useRef, useContext } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import { Share2, UploadCloud, File, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Facebook = ({size=12}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Twitter = ({size=12}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const Linkedin = ({size=12}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Instagram = ({size=12}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;

const JobDetailHeroMini = ({ title, location, date }) => (
  <div className="relative bg-[#0f111a] text-white py-12 px-8 text-center overflow-hidden">
    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/40 via-[#0f111a] to-[#0f111a]"></div>
    

    <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
      <p className="text-xs font-semibold tracking-wide text-gray-400 mb-2">
        HOZTOX Technologies | Full time
      </p>
      <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>
      <p className="text-gray-400 text-xs mb-4">
        {location} | Posted on {date}
      </p>
      
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-gray-500 mb-2">Share this job with your network</span>
        <div className="flex items-center space-x-2 text-gray-400">
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Facebook size={12} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Twitter size={12} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Linkedin size={12} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Instagram size={12} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Share2 size={12} /></a>
        </div>
      </div>
    </div>
  </div>
);

const JobApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, getJobById } = useContext(JobContext);
  const toast = useToast();
  
  const job = getJobById(id);

  const [educations, setEducations] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [resumeFile, setResumeFile] = useState(null);
  const fileInputRef = useRef(null);

  if (!job) {
    return <div className="py-20 text-center text-gray-500">Job not found.</div>;
  }

  // Skills logic
  const [skillsText, setSkillsText] = useState('');
  
  // Qualification logic
  const [qualification, setQualification] = useState('');

  const addEducation = () => setEducations([...educations, { id: Date.now() }]);
  const deleteEducation = (id) => setEducations(educations.filter(ed => ed.id !== id));

  const addExperience = () => setExperiences([...experiences, { id: Date.now() }]);
  const deleteExperience = (id) => setExperiences(experiences.filter(ex => ex.id !== id));

  const months = ['Month', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const years = ['Year', ...Array.from({length: 20}, (_, i) => 2026 - i)];

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };



    const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!skillsText.trim()) {
      toast.error('Please enter your skills in the Skill Set field.');
      return;
    }
    
    if (!resumeFile) {
      toast.error('Please upload your resume in the Attachment Information section.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData(e.target);
      
      const payload = new FormData();
      payload.append('first_name', formData.get('first_name') || '');
      payload.append('last_name', formData.get('last_name') || '');
      payload.append('phone', formData.get('phone') || '');
      payload.append('email', formData.get('email') || '');
      payload.append('city', formData.get('city') || '');
      payload.append('province', formData.get('province') || '');
      if (formData.get('linkedin_url')) {
        payload.append('linkedin_url', formData.get('linkedin_url'));
      }
      payload.append('resume', resumeFile);
      payload.append('years_of_experience', formData.get('experienceYears') || 0);

      const finalQual = qualification === 'Others' ? formData.get('qualificationOther') : qualification;
      
      const profDetails = [{
        job_title: formData.get('currentJobTitle') || '',
        skill_set: skillsText.split(',').map(s => s.trim()).filter(Boolean),
        experience_years: formData.get('experienceYears') || '',
        qualification: finalQual || '',
        employer: formData.get('currentEmployer') || '',
        current_salary: formData.get('currentSalary') || '',
        expected_salary: formData.get('expectedSalary') || '',
      }];
      payload.append('professional_details', JSON.stringify(profDetails));

      const eduInstitutes = formData.getAll('edu_institute');
      if (eduInstitutes.length > 0) {
        const eduMajors = formData.getAll('edu_major');
        const eduDegrees = formData.getAll('edu_degree');
        const eduStartMonths = formData.getAll('edu_start_month');
        const eduStartYears = formData.getAll('edu_start_year');
        const eduEndMonths = formData.getAll('edu_end_month');
        const eduEndYears = formData.getAll('edu_end_year');
        const eduPursuing = formData.getAll('edu_pursuing'); // Checkboxes are tricky, they only send value if checked. Better to get from refs or just build manually. Wait, checkboxes in FormData only appear if checked.
        // We will just read the DOM manually for arrays to be safe:
        const eduElements = Array.from(e.target.querySelectorAll('.edu-block'));
        const educationsArray = eduElements.map(el => {
           const getVal = (name) => { const i = el.querySelector(`[name="${name}"]`); return i ? i.value : ''; };
           const getChecked = (name) => { const i = el.querySelector(`[name="${name}"]`); return i ? i.checked : false; };
           const startM = getVal('edu_start_month'); const startY = getVal('edu_start_year');
           const endM = getVal('edu_end_month'); const endY = getVal('edu_end_year');
           
           const monthMap = {'Jan':'01','Feb':'02','Mar':'03','Apr':'04','May':'05','Jun':'06','Jul':'07','Aug':'08','Sep':'09','Oct':'10','Nov':'11','Dec':'12'};
           const start_date = startM && startM !== 'Month' && startY && startY !== 'Year' ? `${startY}-${monthMap[startM]}-01` : null;
           const end_date = endM && endM !== 'Month' && endY && endY !== 'Year' ? `${endY}-${monthMap[endM]}-01` : null;

           return {
             institute: getVal('edu_institute'),
             major: getVal('edu_major'),
             degree: getVal('edu_degree'),
             start_date: start_date,
             end_date: end_date,
             currently_pursuing: getChecked('edu_pursuing'),
           };
        }).filter(e => e.institute);
        payload.append('education_details', JSON.stringify(educationsArray));
      }

      const expElements = Array.from(e.target.querySelectorAll('.exp-block'));
      if (expElements.length > 0) {
        const experiencesArray = expElements.map(el => {
           const getVal = (name) => { const i = el.querySelector(`[name="${name}"]`); return i ? i.value : ''; };
           const getChecked = (name) => { const i = el.querySelector(`[name="${name}"]`); return i ? i.checked : false; };
           const startM = getVal('exp_start_month'); const startY = getVal('exp_start_year');
           const endM = getVal('exp_end_month'); const endY = getVal('exp_end_year');
           
           const monthMap = {'Jan':'01','Feb':'02','Mar':'03','Apr':'04','May':'05','Jun':'06','Jul':'07','Aug':'08','Sep':'09','Oct':'10','Nov':'11','Dec':'12'};
           const start_date = startM && startM !== 'Month' && startY && startY !== 'Year' ? `${startY}-${monthMap[startM]}-01` : null;
           const end_date = endM && endM !== 'Month' && endY && endY !== 'Year' ? `${endY}-${monthMap[endM]}-01` : null;

           return {
             occupation_title: getVal('exp_title'),
             company: getVal('exp_company'),
             start_date: start_date,
             end_date: end_date,
             currently_working: getChecked('exp_current'),
           };
        }).filter(e => e.occupation_title);
        payload.append('experience_details', JSON.stringify(experiencesArray));
      }

      const { apiRequest } = await import('../api/client');
      await apiRequest(`/api/jobs/${job.id}/apply/`, {
        method: 'POST',
        body: payload
      });

      toast.success('Application submitted successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Error submitting application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <JobDetailHeroMini 
        title={job.title} 
        location={`${job.city ? job.city + ', ' : ''}${job.country || ''}`} 
        date={job.date} 
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-brand-primary border-b border-gray-200">
        <Link to="/" className="hover:underline">Job listing</Link> <span className="text-gray-400 mx-1">&gt;</span> 
        <Link to={`/job/${id || 1}`} className="hover:underline">Job details</Link> <span className="text-gray-400 mx-1">&gt;</span> 
        <span className="text-gray-500">Job application</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Autofill Application */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-800 text-sm">Autofill Application</h3>
          </div>
          <p className="text-xs text-gray-500 mb-4">Upload resumes/CVs in seconds with the autofill option.</p>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".doc,.docx,.pdf,.odt,.rtf" 
          />
          
          <div 
            onClick={handleFileClick}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer flex flex-col items-center justify-center"
          >
             {!resumeFile ? (
               <>
                 <UploadCloud className="text-brand-primary mb-2 opacity-70" size={24} />
                 <p className="text-sm text-gray-600">
                   <span className="text-brand-primary font-medium">Upload your resume</span> or drag and drop it here
                 </p>
                 <p className="text-xs text-gray-400 mt-1">Only .doc, .docx, .pdf, .odt, .rtf</p>
                 <p className="text-xs text-gray-400">(Optional)</p>
               </>
             ) : (
               <div className="flex flex-col items-center">
                 <File className="text-green-500 mb-2" size={24} />
                 <p className="text-sm text-gray-800 font-medium mb-1">{resumeFile.name}</p>
                 <p className="text-xs text-gray-500 mb-3">{(resumeFile.size / 1024).toFixed(2)} KB</p>
                 <button 
                   onClick={clearFile}
                   className="flex items-center text-red-500 hover:text-red-700 text-xs font-medium"
                 >
                   <X size={14} className="mr-1" /> Remove File
                 </button>
               </div>
             )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Basic Info */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800 text-sm">Basic Info</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            <p className="text-xs text-gray-500 mb-4">Enter your essential details for effective communication and evaluation. Include name, contact information, and relevant personal information.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
                <div className="flex gap-2">
                  <select className="border border-gray-300 rounded px-2 py-2 text-sm focus:outline-none focus:border-brand-primary w-24">
                    <option>None</option>
                    <option>Mr.</option>
                    <option>Ms.</option>
                  </select>
                  <input type="text" name="first_name" required className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Last Name <span className="text-red-500">*</span></label>
                <input type="text" name="last_name" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Mobile <span className="text-red-500">*</span></label>
                <div className="flex">
                  <div className="border border-gray-300 border-r-0 rounded-l px-3 py-2 bg-gray-50 text-sm flex items-center">
                    🇮🇳 (+91)
                  </div>
                  <input type="tel" name="phone" required className="flex-1 border border-gray-300 rounded-r px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                <input type="email" name="email" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 text-sm">Address Information</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-xs text-gray-700 mb-1">City <span className="text-red-500">*</span></label>
                <input type="text" name="city" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Province <span className="text-red-500">*</span></label>
                <input type="text" name="province" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800 text-sm">Professional Details</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            <p className="text-xs text-gray-500 mb-4">Enter your relevant professional details to strengthen your job application.</p>
            
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-xs text-gray-700 mb-1">Current Job Title</label>
                <select name="currentJobTitle" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary text-gray-700">
                  <option value="">None</option>
                  {jobs.map(j => (
                    <option key={j.id} value={j.title}>{j.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Skill Set <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="e.g. React, Node.js, Python"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" 
                />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Experience in Years <span className="text-red-500">*</span></label>
                <input type="text" name="experienceYears" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Highest Qualification Held <span className="text-red-500">*</span></label>
                <select 
                  required
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary text-gray-700 mb-2"
                >
                  <option value="">-None-</option>
                  <option>B.Tech/B.E.</option>
                  <option>M.Tech/M.E.</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>B.Sc Computer Science</option>
                  <option>M.Sc Computer Science</option>
                  <option>Diploma in Engineering</option>
                  <option>Others</option>
                </select>
                {qualification === 'Others' && (
                  <input 
                    type="text" 
                    required
                    name="qualificationOther" placeholder="Please specify your qualification" 
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary animate-in fade-in" 
                  />
                )}
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Current Employer</label>
                <input type="text" name="currentEmployer" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Current Salary <span className="text-red-500">*</span></label>
                <input type="text" name="currentSalary" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1">Expected Salary <span className="text-red-500">*</span></label>
                <input type="text" name="expectedSalary" required className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-700 mb-1 flex items-center">
                  Additional Info
                  <span className="ml-1 text-[10px] bg-gray-200 text-gray-500 rounded-full w-3 h-3 flex items-center justify-center">?</span>
                </label>
                <textarea rows="3" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary"></textarea>
              </div>
            </div>
          </div>

          {/* Educational Details */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800 text-sm">Educational Details</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            
            <div className="space-y-8">
              {educations.map((edu, index) => (
                <div key={edu.id} className="relative pl-10 edu-block">
                  {/* Timeline connecting line */}
                  <div className="absolute left-[15px] top-8 bottom-[-32px] w-[2px] bg-gray-100"></div>
                  
                  {/* Step number indicator */}
                  <div className="absolute left-0 top-0 w-[32px] h-[32px] rounded-full border border-gray-200 bg-white flex items-center justify-center text-xs text-gray-500 font-medium z-10">
                    {index + 1}
                  </div>

                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs text-gray-500">Institute / School</label>
                    <button type="button" onClick={() => deleteEducation(edu.id)} className="text-red-400 hover:text-red-600 text-xs transition-colors">Delete</button>
                  </div>
                  <input type="text" name="edu_institute" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4" />
                  
                  <label className="block text-xs text-gray-500 mb-1">Major / Department</label>
                  <input type="text" name="edu_major" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4" />
                  
                  <label className="block text-xs text-gray-500 mb-1">Degree</label>
                  <input type="text" name="edu_degree" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4" />
                  
                  <label className="block text-xs text-gray-500 mb-1">Duration</label>
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-3 mb-4">
                    <select name="edu_start_month" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {months.map(m => <option key={m}>{m}</option>)}
                    </select>
                    <select name="edu_start_year" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {years.map(y => <option key={y}>{y}</option>)}
                    </select>
                    <div className="col-span-2 text-center sm:hidden text-xs text-gray-400 my-0.5">To</div>
                    <span className="text-xs text-gray-400 hidden sm:block flex-shrink-0">To</span>
                    <select name="edu_end_month" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {months.map(m => <option key={m}>{m}</option>)}
                    </select>
                    <select name="edu_end_year" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {years.map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                  
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="checkbox" name="edu_pursuing" className="rounded text-brand-primary focus:ring-brand-primary" />
                    <span className="text-xs text-gray-500">Currently pursuing</span>
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button type="button" onClick={addEducation} className="text-brand-primary text-sm font-medium hover:underline flex items-center">
                <span className="mr-1">+</span> {educations.length === 0 ? 'Add Education' : 'Add More'}
              </button>
            </div>
          </div>

          {/* Experience Details */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800 text-sm">Experience Details</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            <p className="text-xs text-gray-500 mb-6">Provide your work experience details to showcase your professional background.</p>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative pl-10 exp-block">
                  {/* Timeline connecting line */}
                  <div className="absolute left-[15px] top-8 bottom-[-32px] w-[2px] bg-gray-100"></div>
                  
                  {/* Step number indicator */}
                  <div className="absolute left-0 top-0 w-[32px] h-[32px] rounded-full border border-gray-200 bg-white flex items-center justify-center text-xs text-gray-500 font-medium z-10">
                    {index + 1}
                  </div>

                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs text-gray-500">Occupation / Title</label>
                    <button type="button" onClick={() => deleteExperience(exp.id)} className="text-red-400 hover:text-red-600 text-xs transition-colors">Delete</button>
                  </div>
                  <input type="text" name="exp_title" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4" />
                  
                  <label className="block text-xs text-gray-500 mb-1">Company</label>
                  <input type="text" name="exp_company" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4" />
                  
                  <label className="block text-xs text-gray-500 mb-1">Summary</label>
                  <textarea rows="3" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary mb-4"></textarea>
                  
                  <label className="block text-xs text-gray-500 mb-1">Work Duration</label>
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-3 mb-4">
                    <select name="exp_start_month" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {months.map(m => <option key={m}>{m}</option>)}
                    </select>
                    <select name="exp_start_year" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {years.map(y => <option key={y}>{y}</option>)}
                    </select>
                    <div className="col-span-2 text-center sm:hidden text-xs text-gray-400 my-0.5">To</div>
                    <span className="text-xs text-gray-400 hidden sm:block flex-shrink-0">To</span>
                    <select name="exp_end_month" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {months.map(m => <option key={m}>{m}</option>)}
                    </select>
                    <select name="exp_end_year" className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary flex-1 bg-white w-full min-w-0">
                      {years.map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                  
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="checkbox" name="exp_current" className="rounded text-brand-primary focus:ring-brand-primary" />
                    <span className="text-xs text-gray-500">I currently work here</span>
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button type="button" onClick={addExperience} className="text-brand-primary text-sm font-medium hover:underline flex items-center">
                <span className="mr-1">+</span> {experiences.length === 0 ? 'Add Experience' : 'Add More'}
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 text-sm">Social Links</h3>
              <button type="button" className="text-brand-primary text-xs hover:underline">Clear</button>
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">LinkedIn</label>
              <input type="text" name="linkedin_url" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-primary" />
            </div>
          </div>

          {/* Attachment Information */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="font-bold text-gray-800 text-sm mb-4">Attachment Information</h3>
            <div>
              <label className="block text-xs text-gray-700 mb-1">Resume <span className="text-red-500">*</span></label>
              <div className="flex">
                 <button type="button" onClick={handleFileClick} className="bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 px-4 py-2 text-sm rounded-l transition-colors">
                   Browse
                 </button>
                 <div className="flex-1 bg-gray-50 border border-gray-300 border-l-0 rounded-r flex items-center px-3 text-xs text-gray-400">
                    {resumeFile ? (
                      <div className="flex justify-between items-center w-full">
                        <span className="text-gray-700 truncate">{resumeFile.name}</span>
                        <button type="button" onClick={clearFile} className="text-red-500 hover:text-red-700 ml-2">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      'No file selected.'
                    )}
                 </div>
              </div>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-8 flex justify-center space-x-4">
            <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-brand-primary text-white rounded text-sm font-medium hover:bg-orange-600 transition-colors">
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default JobApplication;
