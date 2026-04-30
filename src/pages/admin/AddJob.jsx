import { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { JobContext } from '../../context/JobContext';
import { DepartmentContext } from '../../context/DepartmentContext';
import { useToast } from '../../context/ToastContext';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { AlertCircle, AlertTriangle } from 'lucide-react';

// Helper to count raw text length ignoring HTML tags
const getTextLength = (html) => {
  if (!html) return 0;
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent.trim().length;
};

const MAX_CHARS = 5000;
const getLocalDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const AddJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, addJob, editJob, getJobById } = useContext(JobContext);
  const { departments } = useContext(DepartmentContext);
  const toast = useToast();
  
  const isEditing = Boolean(id);
  
  const initialData = {
    title: '',
    department: '',
    city: '',
    province: '',
    country: '',
    postalCode: '',
    type: 'Full time',
    experience: '',
    industry: '',
    date: getLocalDateString(),
    
    // Required Rich Text
    description: '',
    roleExistsToDo: '',
    whatYouWillOwn: '',
    whatYouWillNotOwn: '',
    requirements: '',
    mindset: '',
    
    // Optional Rich Text
    whatWeAreNotLookingFor: '',
    benefits: '',
    
    skills: []
  };

  const [formData, setFormData] = useState(initialData);
  const [skillInput, setSkillInput] = useState('');
  
  // Edge Case & Validation States
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState({});
  const [summaryError, setSummaryError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDuplicateWarning, setShowDuplicateWarning] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const jobToEdit = getJobById(id);
      if (jobToEdit) {
        setFormData({
          ...jobToEdit,
          skills: jobToEdit.skills || [],
        });
      }
    }
  }, [id, isEditing, getJobById]);

  // Handle BeforeUnload to prevent accidental data loss
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty && !isSubmitting) {
        e.preventDefault();
        e.returnValue = ''; // Required for Chrome
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty, isSubmitting]);

  const handleChange = (e) => {
    setIsDirty(true);
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };
  
  const handleQuillChange = (name, value) => {
    setIsDirty(true);
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' || e.type === 'blur') {
      e.preventDefault();
      const newSkill = skillInput.trim();
      if (newSkill && !formData.skills.includes(newSkill)) {
        setIsDirty(true);
        setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
        setSkillInput('');
        if (errors.skills) setErrors(prev => ({ ...prev, skills: null }));
      }
    }
  };

  const removeSkill = (skillToRemove) => {
    setIsDirty(true);
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skillToRemove) }));
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Standard Required Fields
    const requiredText = ['title', 'department', 'experience', 'industry', 'city', 'province', 'country'];
    requiredText.forEach(field => {
      if (!formData[field] || !formData[field].trim()) {
        newErrors[field] = 'This field is required.';
        isValid = false;
      }
    });

    // Skills Validation
    if (formData.skills.length === 0) {
      newErrors.skills = 'At least one required skill must be added.';
      isValid = false;
    }

    // Date Validation (Cannot be future)
    if (formData.date) {
      const todayStr = getLocalDateString();
      if (formData.date > todayStr) {
        newErrors.date = 'Date cannot be in the future.';
        isValid = false;
      }
    } else {
      newErrors.date = 'Date opened is required.';
      isValid = false;
    }

    // Required Rich Text Validation
    const requiredRichText = ['description', 'roleExistsToDo', 'whatYouWillOwn', 'whatYouWillNotOwn', 'requirements', 'mindset'];
    requiredRichText.forEach(field => {
      const len = getTextLength(formData[field]);
      if (len === 0) {
        newErrors[field] = 'Content is required.';
        isValid = false;
      } else if (len > MAX_CHARS) {
        newErrors[field] = `Exceeds ${MAX_CHARS} character limit.`;
        isValid = false;
      }
    });

    // Optional Rich Text Validation (Just check limit)
    const optionalRichText = ['whatWeAreNotLookingFor', 'benefits'];
    optionalRichText.forEach(field => {
      const len = getTextLength(formData[field]);
      if (len > MAX_CHARS) {
        newErrors[field] = `Exceeds ${MAX_CHARS} character limit.`;
        isValid = false;
      }
    });

    setErrors(newErrors);
    
    if (!isValid) {
      setSummaryError('Please fix the highlighted errors below before submitting.');
    } else {
      setSummaryError('');
    }
    
    return isValid;
  };

  const executeSubmit = () => {
    setIsSubmitting(true);
    setSummaryError('');

    // Simulate network delay and potential failure
    setTimeout(() => {
      // 5% chance of network failure simulation
      if (Math.random() < 0.05) {
        setSummaryError('Submission failed. Please try again.');
        setIsSubmitting(false);
        return;
      }

      let finalData = { ...formData };
      if (skillInput.trim() && !finalData.skills.includes(skillInput.trim())) {
        finalData.skills = [...finalData.skills, skillInput.trim()];
      }
      
      try {
        if (isEditing) {
          editJob(id, finalData);
          toast.success('Job updated successfully');
        } else {
          addJob(finalData);
          toast.success('New job posted successfully');
        }
        setIsDirty(false);
        navigate('/admin/dashboard');
      } catch (err) {
        const detail = err?.message || 'A database error occurred. Please try again.';
        toast.error(detail);
        setIsSubmitting(false);
      }
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent double clicks

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Duplicate Check Logic
    if (!isEditing) {
      const duplicateExists = jobs.some(j => 
        j.status === 'OPEN' && 
        j.title.toLowerCase() === formData.title.trim().toLowerCase() && 
        j.department.toLowerCase() === formData.department.trim().toLowerCase()
      );

      if (duplicateExists) {
        setShowDuplicateWarning(true);
        return;
      }
    }

    executeSubmit();
  };

  const handleDuplicateOverride = () => {
    setShowDuplicateWarning(false);
    executeSubmit();
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{'list': 'ordered'}, {'list': 'bullet'}],
      ['clean']
    ],
  };

  // Render Rich Text Editor with Character Counter and Error State
  const renderRichText = (name, label, required = true) => {
    const len = getTextLength(formData[name]);
    const isOver = len > MAX_CHARS;
    const hasError = errors[name];

    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required ? '' : <span className="text-gray-400 font-normal">(Optional)</span>}
        </label>
        <div className={`${hasError ? 'border-red-500 rounded border' : ''}`}>
          <ReactQuill theme="snow" value={formData[name]} onChange={(v) => handleQuillChange(name, v)} modules={modules} className="bg-white" />
        </div>
        <div className="flex justify-between items-start mt-1">
          {hasError ? (
            <p className="text-xs text-red-600 font-medium">{hasError}</p>
          ) : (
            <div></div> // empty spacer
          )}
          <p className={`text-xs text-right ${isOver ? 'text-red-600 font-bold' : 'text-gray-400'}`}>
            {len}/{MAX_CHARS}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 relative">
      
      {/* Duplicate Warning Modal */}
      {showDuplicateWarning && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 text-center border-t-4 border-yellow-500">
            <AlertTriangle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Duplicate Job Detected</h3>
            <p className="text-sm text-gray-500 mb-6">
              An open job with the title <strong>"{formData.title}"</strong> in the <strong>{formData.department}</strong> department already exists. Are you sure you want to create a duplicate?
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setShowDuplicateWarning(false)} 
                className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleDuplicateOverride} 
                className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 font-medium transition-colors"
              >
                Override and Post
              </button>
            </div>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {isEditing ? 'Edit Job Opening' : 'Add New Job Opening'}
      </h2>
      
      {summaryError && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded shadow-sm flex items-start">
          <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 font-medium">{summaryError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Meta Info Section */}
        <div className="bg-white p-8 border border-gray-200 rounded shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Meta Information</h3>
          <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider font-semibold">All fields below are required unless marked optional</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.title ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. Frontend Developer" />
              {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select name="department" value={formData.department} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.department ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}>
                <option value="">Select a department</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.name}>{dept.name}</option>
                ))}
              </select>
              {errors.department && <p className="text-xs text-red-600 mt-1">{errors.department}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Opened</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.date ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} />
              {errors.date && <p className="text-xs text-red-600 mt-1">{errors.date}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
              <select name="type" value={formData.type} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-brand-primary focus:border-brand-primary outline-none">
                <option>Full time</option>
                <option>Part time</option>
                <option>Contract</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Work Experience</label>
              <input type="text" name="experience" value={formData.experience} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.experience ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. 3 - 5 Years" />
              {errors.experience && <p className="text-xs text-red-600 mt-1">{errors.experience}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
              <input type="text" name="industry" value={formData.industry} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.industry ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. IT Services" />
              {errors.industry && <p className="text-xs text-red-600 mt-1">{errors.industry}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. Kochi" />
              {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Province / State</label>
              <input type="text" name="province" value={formData.province} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.province ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. Kerala" />
              {errors.province && <p className="text-xs text-red-600 mt-1">{errors.province}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary ${errors.country ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} placeholder="e.g. India" />
              {errors.country && <p className="text-xs text-red-600 mt-1">{errors.country}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code <span className="text-gray-400 font-normal">(Optional)</span></label>
              <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-brand-primary focus:border-brand-primary outline-none" placeholder="e.g. 682030" />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
            <div className={`w-full border rounded px-3 py-2 focus-within:ring-1 focus-within:ring-brand-primary focus-within:border-brand-primary flex flex-wrap gap-2 items-center min-h-[42px] ${errors.skills ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}>
              {formData.skills.map((skill, index) => (
                <span key={index} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded flex items-center">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="ml-1 text-orange-500 hover:text-orange-700 font-bold leading-none">&times;</button>
                </span>
              ))}
              <input 
                type="text" 
                value={skillInput} 
                onChange={(e) => { setIsDirty(true); setSkillInput(e.target.value); }} 
                onKeyDown={handleAddSkill}
                onBlur={handleAddSkill}
                placeholder={formData.skills.length === 0 ? "Type a skill and press Enter" : ""} 
                className="flex-1 outline-none min-w-[150px] text-sm bg-transparent"
              />
            </div>
            {errors.skills && <p className="text-xs text-red-600 mt-1">{errors.skills}</p>}
          </div>
        </div>

        {/* Required Content Section */}
        <div className="bg-white p-8 border border-gray-200 rounded shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Required Job Content</h3>
          <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider font-semibold">All fields below are required</p>

          {renderRichText('description', 'Job Description')}
          {renderRichText('roleExistsToDo', 'What This Role Exists to Do')}
          {renderRichText('whatYouWillOwn', 'What You Will Own')}
          {renderRichText('whatYouWillNotOwn', 'What You Will NOT Own')}
          {renderRichText('requirements', 'Requirements')}
          {renderRichText('mindset', 'Mindset')}
        </div>

        {/* Optional Content Section */}
        <div className="bg-white p-8 border border-gray-200 rounded shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Optional Job Content</h3>
          
          {renderRichText('whatWeAreNotLookingFor', 'What We Are Not Looking For', false)}
          {renderRichText('benefits', 'Benefits', false)}
        </div>
        
        <div className="flex justify-end gap-4 mt-8">
          <button type="button" onClick={() => navigate('/admin/jobs')} className="px-6 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 font-medium transition-colors" disabled={isSubmitting}>
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className={`px-6 py-2 rounded text-white font-medium transition-colors shadow-sm ${isSubmitting ? 'bg-orange-400 cursor-not-allowed' : 'bg-brand-primary hover:bg-orange-600'}`}>
            {isSubmitting ? 'Posting...' : 'Post in Careers Page'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddJob;
