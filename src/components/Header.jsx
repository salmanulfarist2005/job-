import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoIcon from '../assets/icon.svg';
import { AuthContext } from '../context/AuthContext';

const Facebook = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Twitter = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const Linkedin = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Instagram = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const Youtube = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { adminUser } = useContext(AuthContext);

  return (
    <header className="bg-[#0f111a] text-white p-4 px-4 sm:px-8 border-b border-gray-800 relative z-50">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-2">
          {/* Logo */}
          {!adminUser && (
            <div className="font-bold text-xl tracking-wider flex items-center">
              <Link to="/" className="flex items-center">
                <img src={logoIcon} alt="HOZTOX Logo" className="w-8 h-8 mr-2 text-white" />
                <span className="text-white">HOZTOX</span>
                <div className="flex flex-col ml-1">
                  <span className="text-[8px] leading-tight text-gray-400 tracking-widest uppercase">Technologies</span>
                  <span className="text-[6px] leading-tight text-gray-500 italic">Stay ahead</span>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium tracking-wide">
          <Link to="https://hoztox.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">HOME</Link>
          <Link to="/" className="text-white hover:text-gray-300">JOBS</Link>
          <Link to="https://hoztox.com/about" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">ABOUT</Link>
        </nav>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex items-center space-x-3 text-gray-400">
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Facebook size={14} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Twitter size={14} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Linkedin size={14} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Instagram size={14} /></a>
          <a href="#" className="hover:text-white border border-gray-600 rounded-full p-1.5"><Youtube size={14} /></a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0f111a] border-b border-gray-800 shadow-xl flex flex-col py-4 px-6 space-y-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-4 text-sm font-medium tracking-wide">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gray-300">HOME</Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gray-300">JOBS</Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gray-300">ABOUT</Link>
          </nav>

          <div className="pt-4 border-t border-gray-800 flex items-center space-x-4 text-gray-400">
            <a href="#" className="hover:text-white border border-gray-600 rounded-full p-2"><Facebook size={16} /></a>
            <a href="#" className="hover:text-white border border-gray-600 rounded-full p-2"><Twitter size={16} /></a>
            <a href="#" className="hover:text-white border border-gray-600 rounded-full p-2"><Linkedin size={16} /></a>
            <a href="#" className="hover:text-white border border-gray-600 rounded-full p-2"><Instagram size={16} /></a>
            <a href="#" className="hover:text-white border border-gray-600 rounded-full p-2"><Youtube size={16} /></a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
