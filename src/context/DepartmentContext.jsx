import { createContext, useEffect, useState, useContext } from 'react';
import { apiRequest } from '../api/client';
import { AuthContext } from './AuthContext';

export const DepartmentContext = createContext();

export const DepartmentProvider = ({ children }) => {
  const [departments, setDepartments] = useState([]);
  const { isAuthenticated } = useContext(AuthContext);

  const fetchDepartments = async () => {
    try {
      const endpoint = isAuthenticated ? '/api/admin/departments/' : '/api/departments/';
      const data = await apiRequest(endpoint);
      setDepartments((data || []).map((dept) => ({ id: String(dept.id), name: dept.name })));
    } catch (error) {
      console.error('Failed to load departments:', error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, [isAuthenticated]);

  const addDepartment = async (name) => {
    await apiRequest('/api/admin/departments/', {
      method: 'POST',
      body: JSON.stringify({ name: name.trim() }),
    });
    await fetchDepartments();
  };

  const deleteDepartment = async (id) => {
    await apiRequest(`/api/admin/departments/${id}/`, { method: 'DELETE' });
    setDepartments((prev) => prev.filter((dept) => dept.id !== String(id)));
  };

  return (
    <DepartmentContext.Provider value={{ departments, addDepartment, deleteDepartment, refreshDepartments: fetchDepartments }}>
      {children}
    </DepartmentContext.Provider>
  );
};
