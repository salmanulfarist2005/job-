import { useState, useEffect, useCallback } from 'react';
import Hero from '../components/Hero';
import FiltersSidebar from '../components/FiltersSidebar';
import JobCard from '../components/JobCard';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { apiRequest } from '../api/client';

const JobListing = () => {
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);        // for sidebar filter options
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [filters, setFilters] = useState({
    city: [],
    industry: [],
    experience: [],
  });

  const PAGE_SIZE = 10;

  // ── Fetch all jobs once for sidebar options ────────────────────
  const fetchAllJobsForSidebar = async () => {
    try {
      const data = await apiRequest('/api/jobs/?page_size=1000');
      setAllJobs(data.results || []);
    } catch (err) {
      console.error('Failed to fetch sidebar options:', err);
    }
  };

  // ── Fetch filtered + paginated jobs ───────────────────────────
  const fetchJobs = async (page = 1, overrides = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      const search        = overrides.searchTerm    ?? searchTerm;
      const location      = overrides.locationTerm  ?? locationTerm;
      const jobType       = overrides.jobTypeFilter ?? jobTypeFilter;
      const activeFilters = overrides.filters       ?? filters;

      // Search
      if (search.trim()) params.append('search', search.trim());

      // Location → OR across city, country, province
      if (location.trim()) params.append('location', location.trim());

      // Job Type — must match backend exactly e.g. "Full-time"
      if (jobType && jobType !== 'All') {
        params.append('job_type', jobType);
      }

      // Sidebar filters
      if (activeFilters.city.length > 0) {
        params.append('city', activeFilters.city[0]);
      }
      if (activeFilters.industry.length > 0) {
        params.append('industry', activeFilters.industry[0]);
      }
      if (activeFilters.experience.length > 0) {
        params.append('experience', activeFilters.experience[0]);
      }

      params.append('page', page);
      params.append('page_size', PAGE_SIZE);

      const data = await apiRequest(`/api/jobs/?${params.toString()}`, { method: 'GET' });
      setJobs(data.results || []);
      setTotalCount(data.count || 0);
      setTotalPages(data.total_pages || 1);
      setCurrentPage(data.current_page || 1);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // ── On mount ───────────────────────────────────────────────────
  useEffect(() => {
    fetchAllJobsForSidebar();
    fetchJobs(1);
  }, []);

  const handleSearch = () => fetchJobs(1);

  const handleJobTypeChange = (value) => {
    setJobTypeFilter(value);
    fetchJobs(1, { jobTypeFilter: value });
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    fetchJobs(1, { filters: newFilters });
  };

  const handlePageChange = (page) => {
    fetchJobs(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearAll = () => {
    setSearchTerm('');
    setLocationTerm('');
    setJobTypeFilter('All');
    setFilters({ city: [], industry: [], experience: [] });
    fetchJobs(1, {
      searchTerm: '',
      locationTerm: '',
      jobTypeFilter: 'All',
      filters: { city: [], industry: [], experience: [] },
    });
  };

  const isSearchActive =
    searchTerm || locationTerm || jobTypeFilter !== 'All' ||
    filters.city.length > 0 || filters.industry.length > 0 || filters.experience.length > 0;

  return (
    <div>
      <Hero />

      <div id="openings" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Join Us</h2>
          <p className="text-gray-500 text-sm">
            {loading
              ? 'Loading...'
              : totalCount === 0
              ? 'No open positions at the moment.'
              : `${totalCount} open position${totalCount !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar — gets allJobs for full filter options */}
          <FiltersSidebar
            jobs={allJobs}
            filters={filters}
            setFilters={handleFiltersChange}
            jobTypeFilter={jobTypeFilter}
            setJobTypeFilter={handleJobTypeChange}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">

            {/* Search Bars */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={15} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Job title or skill..."
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm"
                />
              </div>
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin size={15} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="City or Country..."
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-brand-primary hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shadow-sm"
              >
                Search
              </button>
            </div>

            {/* Job List */}
            <div className="flex flex-col">
              {loading ? (
                <div className="py-16 text-center text-gray-400 text-sm">Loading...</div>

              ) : totalCount === 0 && !isSearchActive ? (
                <div className="py-16 text-center">
                  <Briefcase className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <p className="text-gray-600 font-medium text-lg mb-1">No open positions at the moment.</p>
                  <p className="text-gray-400 text-sm">Check back soon — we're always growing!</p>
                </div>

              ) : jobs.length === 0 ? (
                <div className="py-16 text-center">
                  <Search className="mx-auto h-10 w-10 text-gray-300 mb-4" />
                  <p className="text-gray-600 font-medium text-lg mb-1">No jobs match your search criteria.</p>
                  <p className="text-gray-400 text-sm mb-4">Try adjusting your keywords or filters.</p>
                  {isSearchActive && (
                    <button
                      onClick={clearAll}
                      className="text-brand-primary hover:text-orange-700 text-sm font-medium underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>

              ) : (
                <>
                  <div className="divide-y divide-gray-100">
                    {jobs.map(job => (
                      <JobCard key={job.id} {...job} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-10">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-3 py-1.5 border rounded text-sm font-medium transition-colors ${
                            page === currentPage
                              ? 'bg-brand-primary text-white border-brand-primary'
                              : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListing;