import { Link } from 'react-router-dom';
import { MapPin, Calendar, Briefcase, ChevronRight } from 'lucide-react';

const extractTextFromHTML = (html) => {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').trim();
};

const JobCard = ({ id, title, department, city, country, type, date, description, skills }) => {
  const location = [city, country].filter(Boolean).join(', ');
  const snippet = extractTextFromHTML(description);

  return (
    <div className="group border-b border-gray-200 py-6 px-2 hover:bg-orange-50/40 transition-all rounded-lg">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Title + Department */}
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Link
              to={`/job/${id}`}
              className="text-brand-primary font-semibold text-lg hover:underline leading-tight truncate max-w-full"
            >
              {title}
            </Link>
            {department && (
              <span className="flex-shrink-0 text-xs bg-orange-100 text-orange-700 font-medium px-2 py-0.5 rounded-full">
                {department}
              </span>
            )}
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
            {location && (
              <span className="flex items-center gap-1">
                <MapPin size={11} className="text-gray-400" />
                {location}
              </span>
            )}
            {date && (
              <span className="flex items-center gap-1">
                <Calendar size={11} className="text-gray-400" />
                {date}
              </span>
            )}
            {type && (
              <span className="flex items-center gap-1">
                <Briefcase size={11} className="text-gray-400" />
                {type}
              </span>
            )}
          </div>

          {/* Description snippet */}
          {snippet && (
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-3">
              {snippet}
            </p>
          )}

          {/* Skills chips */}
          {skills && skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {skills.slice(0, 5).map((skill, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-gray-100 text-gray-600 border border-gray-200 px-2 py-0.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
              {skills.length > 5 && (
                <span className="text-[11px] text-gray-400 self-center">+{skills.length - 5} more</span>
              )}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="flex-shrink-0 sm:ml-4 mt-2 sm:mt-0">
          <Link
            to={`/job/${id}`}
            className="inline-flex items-center text-sm font-medium text-brand-primary hover:text-orange-700 group-hover:underline transition-colors whitespace-nowrap"
          >
            View Job <ChevronRight size={15} className="ml-0.5 mt-px" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
