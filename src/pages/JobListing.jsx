import { useContext, useState, useMemo } from 'react';
import { JobContext } from '../context/JobContext';
import Hero from '../components/Hero';
import FiltersSidebar from '../components/FiltersSidebar';
import JobCard from '../components/JobCard';
import { Search, MapPin, Briefcase } from 'lucide-react';

const JobListing = () => {
  const { jobs } = useContext(JobContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [filters, setFilters] = useState({
    city: [],
    industry: [],
    experience: []
  });

  // Only OPEN jobs, sorted by date DESC
  const openJobs = useMemo(() =>
    jobs
      .filter(j => j.status === 'OPEN')
      .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    return openJobs.filter(job => {
      // Keyword: matches title or skills array
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const inTitle = job.title?.toLowerCase().includes(q);
        const inSkills = job.skills?.some(s => s.toLowerCase().includes(q));
        if (!inTitle && !inSkills) return false;
      }

      // Location: city or country text
      if (locationTerm) {
        const q = locationTerm.toLowerCase();
        const inCity = job.city?.toLowerCase().includes(q);
        const inCountry = job.country?.toLowerCase().includes(q);
        const inProvince = job.province?.toLowerCase().includes(q);
        if (!inCity && !inCountry && !inProvince) return false;
      }

      // Job Type dropdown
      if (jobTypeFilter && jobTypeFilter !== 'All') {
        if (job.type !== jobTypeFilter) return false;
      }

      // Sidebar filters
      if (filters.city.length > 0) {
        if (!filters.city.some(c => job.city?.toLowerCase().includes(c.toLowerCase()))) return false;
      }
      if (filters.industry.length > 0) {
        if (!filters.industry.some(ind => job.industry?.toLowerCase().includes(ind.toLowerCase()))) return false;
      }
      if (filters.experience.length > 0) {
        if (!filters.experience.some(exp => job.experience?.toLowerCase().includes(exp.toLowerCase()))) return false;
      }

      return true;
    });
  }, [openJobs, searchTerm, locationTerm, jobTypeFilter, filters]);

  const isSearchActive = searchTerm || locationTerm || jobTypeFilter !== 'All' ||
    filters.city.length > 0 || filters.industry.length > 0 || filters.experience.length > 0;

  return (
    <div>
      <Hero />

      <div id="openings" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Join Us</h2>
          <p className="text-gray-500 text-sm">
            {openJobs.length === 0
              ? 'No open positions at the moment.'
              : `${filteredJobs.length} of ${openJobs.length} open position${openJobs.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <FiltersSidebar
            jobs={openJobs}
            filters={filters}
            setFilters={setFilters}
            jobTypeFilter={jobTypeFilter}
            setJobTypeFilter={setJobTypeFilter}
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
                  placeholder="City or Country..."
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm"
                />
              </div>
              <button
                onClick={() => {}}
                className="bg-brand-primary hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shadow-sm"
              >
                Search
              </button>
            </div>

            {/* Job List */}
            <div className="flex flex-col">
              {openJobs.length === 0 ? (
                /* No open jobs at all */
                <div className="py-16 text-center">
                  <Briefcase className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <p className="text-gray-600 font-medium text-lg mb-1">No open positions at the moment.</p>
                  <p className="text-gray-400 text-sm">Check back soon — we're always growing!</p>
                </div>
              ) : filteredJobs.length === 0 ? (
                /* Search/filter returned nothing */
                <div className="py-16 text-center">
                  <Search className="mx-auto h-10 w-10 text-gray-300 mb-4" />
                  <p className="text-gray-600 font-medium text-lg mb-1">No jobs match your search criteria.</p>
                  <p className="text-gray-400 text-sm mb-4">Try adjusting your keywords or filters.</p>
                  {isSearchActive && (
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setLocationTerm('');
                        setJobTypeFilter('All');
                        setFilters({ city: [], industry: [], experience: [] });
                      }}
                      className="text-brand-primary hover:text-orange-700 text-sm font-medium underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {filteredJobs.map(job => (
                    <JobCard key={job.id} {...job} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListing;
