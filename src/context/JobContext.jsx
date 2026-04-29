import { createContext, useEffect, useState, useContext } from 'react';
import { apiRequest } from '../api/client';
import { AuthContext } from './AuthContext';

export const JobContext = createContext();

const mapApiJobToUi = (job) => ({
  id: String(job.id),
  title: job.title,
  department: job.department_name || job.department?.name || '',
  departmentId: job.department?.id ?? null,
  city: job.city,
  province: job.province,
  country: job.country,
  postalCode: job.postal_code || '',
  experience: job.work_experience || '',
  type: (job.job_type || '').replace('-', ' '),
  job_type: job.job_type || '',
  industry: job.industry || '',
  date: job.date_opened || '',
  status: job.status || 'OPEN',
  dateClosed: job.date_closed || null,
  description: job.description || '',
  roleExistsToDo: job.role_purpose || '',
  whatYouWillOwn: job.will_own || '',
  whatYouWillNotOwn: job.will_not_own || '',
  requirements: job.requirements || '',
  mindset: job.mindset || '',
  whatWeAreNotLookingFor: job.not_looking_for || '',
  benefits: job.benefits || '',
  skills: job.skills || [],
});

const mapUiJobToApi = (job, departmentId) => ({
  title: job.title,
  description: job.description,
  role_purpose: job.roleExistsToDo,
  will_own: job.whatYouWillOwn,
  will_not_own: job.whatYouWillNotOwn,
  requirements: job.requirements,
  mindset: job.mindset,
  not_looking_for: job.whatWeAreNotLookingFor || '',
  benefits: job.benefits || '',
  department: departmentId,
  work_experience: job.experience,
  job_type: (job.type || 'Full-time').replace(' ', '-'),
  industry: job.industry,
  skills: job.skills || [],
  city: job.city,
  province: job.province,
  country: job.country,
  postal_code: job.postalCode || '',
  status: job.status || 'OPEN',
  date_opened: job.date,
});

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const { isAuthenticated } = useContext(AuthContext);

  const fetchJobs = async () => {
    try {
      let detailRequests;

      if (isAuthenticated) {
        // Admin — plain array response
        const listData = await apiRequest('/api/admin/jobs/');
        detailRequests = (listData || []).map((job) =>
          apiRequest(`/api/admin/jobs/${job.id}/`).catch(() => job)
        );
      } else {
        // Public — paginated response → extract results
        const response = await apiRequest('/api/jobs/?page_size=100');
        const listData = response.results || response || [];
        detailRequests = listData.map((job) =>
          apiRequest(`/api/jobs/${job.id}/`).catch(() => job)
        );
      }

      const jobsWithDetails = await Promise.all(detailRequests);
      setJobs(jobsWithDetails.map(mapApiJobToUi));
    } catch (error) {
      console.error('Failed to load jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [isAuthenticated]);

  const resolveDepartmentId = async (departmentName) => {
    const departments = await apiRequest('/api/admin/departments/');
    const match = (departments || []).find(
      (dept) => dept.name?.toLowerCase() === (departmentName || '').toLowerCase()
    );
    if (!match) {
      throw new Error('Selected department does not exist.');
    }
    return match.id;
  };

  const addJob = async (job) => {
    const departmentId = await resolveDepartmentId(job.department);
    await apiRequest('/api/admin/jobs/', {
      method: 'POST',
      body: JSON.stringify(mapUiJobToApi(job, departmentId)),
    });
    await fetchJobs();
  };

  const editJob = async (id, updatedJob) => {
    const departmentId = await resolveDepartmentId(updatedJob.department);
    await apiRequest(`/api/admin/jobs/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(mapUiJobToApi(updatedJob, departmentId)),
    });
    await fetchJobs();
  };

  const deleteJob = async (id) => {
    await apiRequest(`/api/admin/jobs/${id}/`, { method: 'DELETE' });
    setJobs((prev) => prev.filter((job) => job.id !== String(id)));
  };

  const closeJob = async (id) => {
    await apiRequest(`/api/admin/jobs/${id}/toggle-status/`, {
      method: 'POST',
      body: JSON.stringify({ status: 'CLOSED' }),
    });
    await fetchJobs();
  };

  const getJobById = (id) => jobs.find((job) => String(job.id) === String(id));

  return (
    <JobContext.Provider
      value={{
        jobs,
        addJob,
        editJob,
        deleteJob,
        closeJob,
        getJobById,
        refreshJobs: fetchJobs,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};