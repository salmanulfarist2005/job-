import { createContext, useEffect, useState, useContext } from 'react';
import { apiRequest, API_BASE_URL } from '../api/client';
import { AuthContext } from './AuthContext';

export const SubmissionContext = createContext();

const toMonthYear = (dateValue) => {
  if (!dateValue) {
    return { month: '', year: '' };
  }
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) {
    return { month: '', year: '' };
  }
  return {
    month: d.toLocaleString('en-US', { month: 'short' }),
    year: String(d.getFullYear()),
  };
};

const mapApplicationToUi = (item) => {
  const firstProfessional = item.professional_details?.[0];
  return {
    id: item.id,
    name: item.full_name || `${item.first_name || ''} ${item.last_name || ''}`.trim(),
    email: item.email,
    mobile: item.phone,
    city: item.city,
    province: item.province,
    jobId: String(item.job),
    job: item.job_title || '',
    date: item.applied_at ? new Date(item.applied_at).toISOString().split('T')[0] : '',
    status: item.status,
    resumeFileName: item.resume_download_name,
    resumeAvailable: Boolean(item.resume),
    resumeUrl: item.resume ? `${API_BASE_URL}${item.resume}` : '',
    currentJobTitle: firstProfessional?.job_title || '',
    experienceYears: firstProfessional?.experience_years ? `${firstProfessional.experience_years} Years` : '',
    qualification: firstProfessional?.qualification || '',
    currentEmployer: firstProfessional?.employer || '',
    currentSalary: firstProfessional?.current_salary || '',
    expectedSalary: firstProfessional?.expected_salary || '',
    additionalInfo: '',
    linkedin: item.linkedin_url || '',
    skills: firstProfessional?.skill_set || [],
    educations: (item.education_details || []).map((edu) => {
      const start = toMonthYear(edu.start_date);
      const end = toMonthYear(edu.end_date);
      return {
        id: edu.id,
        institute: edu.institute,
        major: edu.major,
        degree: edu.degree,
        startMonth: start.month,
        startYear: start.year,
        endMonth: end.month,
        endYear: end.year,
        isPursuing: edu.currently_pursuing,
      };
    }),
    experiences: (item.experience_details || []).map((exp) => {
      const start = toMonthYear(exp.start_date);
      const end = toMonthYear(exp.end_date);
      return {
        id: exp.id,
        title: exp.occupation_title,
        company: exp.company,
        summary: '',
        startMonth: start.month,
        startYear: start.year,
        endMonth: end.month,
        endYear: end.year,
        isCurrent: exp.currently_working,
      };
    }),
  };
};

export const SubmissionProvider = ({ children }) => {
  const [submissions, setSubmissions] = useState([]);
  const { isAuthenticated } = useContext(AuthContext);

  const fetchSubmissions = async () => {
    if (!isAuthenticated) return;
    try {
      const data = await apiRequest('/api/admin/applications/');
      const detailPromises = (data || []).map((row) => apiRequest(`/api/admin/applications/${row.id}/`));
      const detailed = await Promise.all(detailPromises);
      setSubmissions(detailed.map(mapApplicationToUi));
    } catch (error) {
      console.error('Failed to load submissions:', error);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, [isAuthenticated]);

  const getSubmissionById = (id) => submissions.find((sub) => String(sub.id) === String(id));

  const getSubmissionsByJobId = (jobId) =>
    submissions
      .filter((sub) => sub.jobId?.toString() === jobId.toString())
      .sort((a, b) => new Date(b.date) - new Date(a.date));

  const updateSubmissionStatus = async (id, newStatus) => {
    await apiRequest(`/api/admin/applications/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    setSubmissions((prev) =>
      prev.map((sub) => (String(sub.id) === String(id) ? { ...sub, status: newStatus } : sub))
    );
  };

  const deleteSubmission = async (id) => {
    await apiRequest(`/api/admin/applications/${id}/`, { method: 'DELETE' });
    setSubmissions((prev) => prev.filter((sub) => String(sub.id) !== String(id)));
  };

  const isDuplicateApplication = (email, jobId) =>
    submissions.some(
      (sub) => sub.email?.toLowerCase() === email.toLowerCase() && sub.jobId?.toString() === jobId.toString()
    );

  const addSubmission = async () => {
    throw new Error('Direct submission from this screen is not wired yet.');
  };

  return (
    <SubmissionContext.Provider
      value={{
        submissions,
        getSubmissionById,
        getSubmissionsByJobId,
        updateSubmissionStatus,
        deleteSubmission,
        addSubmission,
        isDuplicateApplication,
        refreshSubmissions: fetchSubmissions,
      }}
    >
      {children}
    </SubmissionContext.Provider>
  );
};
