import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../services/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-slate-900">
            Porto<span className="text-brand-accent">Skill</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/explore" className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors">
            Explore Skill
          </Link>
          <Link to="/pricing" className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors">
            Pricing
          </Link>
          
          {!loading && (
            <>
              {user ? (
                <Link to="/dashboard" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-bold transition-colors">
                  <User className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : (
                <Link to="/login" className="text-slate-600 hover:text-slate-900 text-sm font-semibold transition-colors">
                  Login
                </Link>
              )}
            </>
          )}

          <Link
            to="/test"
            className="btn-primary text-sm"
          >
            Mulai Gratis
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="text-slate-900" /> : <Menu className="text-slate-900" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link to="/explore" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Explore Skill</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Pricing</Link>
          
          {user ? (
            <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-blue-600 font-bold">Dashboard</Link>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium">Login</Link>
          )}

          <Link
            to="/test"
            onClick={() => setIsOpen(false)}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-center"
          >
            Mulai Gratis
          </Link>
        </div>
      )}
    </nav>
  );
}
