import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import {
  LayoutDashboard,
  Target,
  FileCode,
  FolderKanban,
  User,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { useAuth } from '../services/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const { userRole } = useAuth();
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    ...(userRole === 'mentor' || userRole === 'dev' ? [
      { icon: FolderKanban, label: 'Portal Mentor', path: '/mentor-dashboard' }
    ] : [
      { icon: Target, label: 'Program Skill', path: '/program/design' },
      { icon: FolderKanban, label: 'Project Saya', path: '/projects' },
      { icon: FileCode, label: 'Portofolio', path: '/portfolio' },
    ]),
    { icon: User, label: 'Profil', path: '/profile' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen fixed left-0 top-0 bottom-0 z-40 hidden lg:flex flex-col">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-slate-900">
            Porto<span className="text-brand-accent">Skill</span>
          </span>
        </Link>
      </div>

      <nav className="flex-grow px-4 mt-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all group",
                isActive
                  ? "bg-blue-50 text-blue-600 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
              )} />
              <span className="flex-grow">{item.label}</span>
              <ChevronRight className={cn(
                "w-4 h-4 transition-transform",
                isActive ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
              )} />
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-100">
         <div className="card p-5 bg-slate-50/50 border-slate-100 mb-6">
           <div className="flex items-center justify-between mb-2">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Weekly Target</span>
             <span className="text-xs font-bold text-slate-900 tracking-tight">2/5</span>
           </div>
           <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
             <div className="bg-blue-600 h-full w-[40%]" />
           </div>
         </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-slate-400 hover:text-red-500 transition-colors w-full px-4 py-3 hover:bg-red-50 rounded-xl text-sm font-bold uppercase tracking-wider"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
}
