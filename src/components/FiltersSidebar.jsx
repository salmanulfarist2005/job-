import { useMemo } from 'react';
import { X } from 'lucide-react';

const FiltersSidebar = ({ jobs = [], filters, setFilters, jobTypeFilter, setJobTypeFilter }) => {

  const uniqueCities = useMemo(() => {
    const cities = jobs.map(j => j.city).filter(Boolean);
    return [...new Set(cities)].sort();
  }, [jobs]);

  const uniqueIndustries = useMemo(() => {
    const industries = jobs.map(j => j.industry).filter(Boolean);
    return [...new Set(industries)].sort();
  }, [jobs]);

  const uniqueExperiences = useMemo(() => {
    const exps = jobs.map(j => j.experience || j.work_experience).filter(Boolean);
    return [...new Set(exps)].sort();
  }, [jobs]);

  const handleCheckboxChange = (filterCategory, value) => {
    setFilters(prev => {
      const currentSelection = prev[filterCategory];
      const isSelected = currentSelection.includes(value);
      const newSelection = isSelected
        ? currentSelection.filter(item => item !== value)
        : [...currentSelection, value];
      return { ...prev, [filterCategory]: newSelection };
    });
  };

  const hasActiveFilters =
    filters.city.length > 0 ||
    filters.industry.length > 0 ||
    filters.experience.length > 0 ||
    (jobTypeFilter && jobTypeFilter !== 'All');

  const clearAll = () => {
    setFilters({ city: [], industry: [], experience: [] });
    setJobTypeFilter('All');
  };

  return (
    <div className="w-full md:w-56 flex-shrink-0 mb-8 md:mb-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-brand-primary hover:text-orange-700 flex items-center gap-1 transition-colors"
          >
            <X size={12} /> Clear all
          </button>
        )}
      </div>

      {/* Job Type */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Job Type</h4>
        <select
          value={jobTypeFilter}
          onChange={e => setJobTypeFilter(e.target.value)}
          className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
        >
          <option value="All">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
          <option value="Freelance">Freelance</option>
        </select>
      </div>

      {/* City Filter */}
      {uniqueCities.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">City</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {uniqueCities.map((city, idx) => (
              <label key={idx} className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.city?.includes(city)}
                  onChange={() => handleCheckboxChange('city', city)}
                  className="rounded text-brand-primary focus:ring-brand-primary accent-brand-primary"
                />
                <span>{city}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Industry Filter */}
      {uniqueIndustries.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Industry</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {uniqueIndustries.map((industry, idx) => (
              <label key={idx} className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.industry?.includes(industry)}
                  onChange={() => handleCheckboxChange('industry', industry)}
                  className="rounded text-brand-primary focus:ring-brand-primary accent-brand-primary"
                />
                <span>{industry}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Work Experience Filter */}
      {uniqueExperiences.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Work Experience</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
            {uniqueExperiences.map((exp, idx) => (
              <label key={idx} className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters?.experience?.includes(exp)}
                  onChange={() => handleCheckboxChange('experience', exp)}
                  className="rounded text-brand-primary focus:ring-brand-primary accent-brand-primary"
                />
                <span>{exp}</span>
              </label>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default FiltersSidebar;