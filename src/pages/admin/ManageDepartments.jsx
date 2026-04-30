import { useState, useContext } from 'react';
import { DepartmentContext } from '../../context/DepartmentContext';
import { Plus, Trash2, Building2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import ConfirmModal from '../../components/ConfirmModal';

const ManageDepartments = () => {
  const { departments, addDepartment, deleteDepartment } = useContext(DepartmentContext);
  const toast = useToast();
  const [newDeptName, setNewDeptName] = useState('');
  const [error, setError] = useState('');
  const [confirmConfig, setConfirmConfig] = useState({ isOpen: false, title: '', message: '', onConfirm: () => {} });

  const handleAdd = (e) => {
    e.preventDefault();
    setError('');
    
    if (!newDeptName.trim()) {
      setError('Department name cannot be empty');
      return;
    }

    try {
      addDepartment(newDeptName);
      setNewDeptName(''); // Clear input on success
      toast.success('Department added successfully');
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  const handleDelete = (id, name) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Delete Department?',
      message: `Are you sure you want to delete the "${name}" department? This might affect job listings associated with it.`,
      onConfirm: () => {
        deleteDepartment(id);
        toast.success('Department deleted successfully');
      }
    });
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Manage Departments</h2>
          <p className="text-sm text-gray-500 mt-1">Add or remove departments for job listings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add New Department Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Building2 size={18} className="mr-2 text-brand-primary" />
              Add Department
            </h3>
            
            <form onSubmit={handleAdd} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded text-sm border-l-4 border-red-500">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
                <input
                  type="text"
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  placeholder="e.g. Human Resources"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                />
              </div>
              
              <button
                type="submit"
                className="w-full flex justify-center items-center px-4 py-2 bg-brand-primary text-white rounded hover:bg-orange-600 font-medium transition-colors"
              >
                <Plus size={16} className="mr-1" /> Add Department
              </button>
            </form>
          </div>
        </div>

        {/* List of Departments */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department Name</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {departments.length > 0 ? (
                  departments.map(dept => (
                    <tr key={dept.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {dept.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => handleDelete(dept.id, dept.name)}
                          className="text-red-500 hover:text-red-700 flex items-center justify-end w-full"
                          title="Delete Department"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2" className="px-6 py-8 text-center text-gray-500">
                      No departments created yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <ConfirmModal 
        {...confirmConfig} 
        onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })} 
      />
    </div>
  );
};

export default ManageDepartments;
