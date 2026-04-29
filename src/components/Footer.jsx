import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f8f9fa] border-t border-gray-200 py-6 px-8 relative">
      <div className="flex flex-col items-center justify-center text-xs text-gray-500">
        <div className="flex space-x-6 mb-4">
          <a href="#" className="hover:text-brand-primary">Visit website</a>
          <a href="#" className="hover:text-brand-primary">Contact</a>
          <a href="#" className="hover:text-brand-primary">Awards</a>
          <a href="#" className="hover:text-brand-primary">Life</a>
        </div>
        <div className="flex items-center space-x-2">
          <span>Powered by</span>
          <span className="font-semibold text-gray-700 flex items-center">
            {/* Logo placeholder */}
            <div className="w-4 h-4 bg-red-500 rounded-sm mr-1"></div>
            Hoztox Technologies
          </span>
        </div>
      </div>
      
      <button 
        onClick={scrollToTop}
        className="absolute right-8 top-1/2 -translate-y-1/2 bg-brand-primary text-white p-2 rounded-full shadow-md hover:bg-orange-600 transition-colors"
      >
        <ArrowUp size={16} />
      </button>
    </footer>
  );
};

export default Footer;
