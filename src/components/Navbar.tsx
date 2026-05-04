import { Link } from 'react-router-dom';
import { GraduationCap, Users, Briefcase, Mail, LogIn } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-bottom border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link id="logo-link" to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-display font-bold tracking-tight">AlumniConnect</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link id="nav-directory" to="/directory" className="nav-link flex items-center gap-2">
            <Users size={18} /> Directory
          </Link>
          <Link id="nav-jobs" to="/jobs" className="nav-link flex items-center gap-2">
            <Briefcase size={18} /> Jobs
          </Link>
          <Link id="nav-contact" to="/contact" className="nav-link flex items-center gap-2">
            <Mail size={18} /> Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link id="nav-login" to="/login" className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2">
            Login
          </Link>
          <Link id="nav-register" to="/register" className="apple-button flex items-center gap-2">
            <LogIn size={18} /> Join Today
          </Link>
        </div>
      </div>
    </nav>
  );
}
