import React from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Shield, 
  Calendar, 
  Zap, 
  Crown, 
  ArrowRight, 
  Code, 
  Users,
  Settings,
  CreditCard,
  History,
  LogOut,
  ChevronRight,
  Clock
} from 'lucide-react';
import { useAuth } from '../services/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import Sidebar from '../components/Sidebar';
import { cn } from '../lib/utils';

export default function ProfilePage() {
  const { user, profile, userRole, loading, subscription } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return null;

  // Assuming a 30-day cycle for the progress bar calculation
  const totalDays = 30;
  const progressPercent = subscription?.isPremium 
    ? Math.min(100, Math.max(0, (subscription.daysLeft / totalDays) * 100))
    : 0;

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow lg:pl-64 p-6 md:p-10 grid-bg">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profil Saya</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Kelola informasi akun dan langganan PortoSkill kamu.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: User Info */}
          <div className="lg:col-span-2 space-y-8">
            <section className="card p-8 bg-white shadow-xl shadow-slate-200/50">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 relative overflow-hidden group">
                  {profile?.photoURL ? (
                    <img src={profile.photoURL} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-10 h-10" />
                  )}
                  <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-center md:text-left flex-grow">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-slate-900">{profile?.displayName || 'User PortoSkill'}</h2>
                    {subscription?.isPremium && (
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1">
                        <Crown className="w-3 h-3 fill-current" />
                        PRO
                      </span>
                    )}
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                      userRole === 'dev' ? "bg-red-100 text-red-600" : 
                      userRole === 'mentor' ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-600"
                    )}>
                      {userRole?.toUpperCase() || 'USER'}
                    </span>
                  </div>
                  <p className="text-slate-500 font-medium flex items-center justify-center md:justify-start gap-2">
                    <Mail className="w-4 h-4" />
                    {user?.email}
                  </p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="px-6 py-2 border border-red-200 text-red-600 rounded-xl font-bold text-sm hover:bg-red-50 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Keluar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-slate-50">
                <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">User ID</p>
                   <p className="text-sm font-mono text-slate-700">{user?.uid}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Terdaftar Sejak</p>
                   <p className="text-sm font-medium text-slate-700">
                     {profile?.createdAt ? new Date(profile.createdAt.toDate()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                   </p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Metode Login</p>
                   <p className="text-sm font-medium text-slate-700 capitalize">{profile?.loginMethod || 'Email'}</p>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lokasi</p>
                   <p className="text-sm font-medium text-slate-700">Indonesia</p>
                </div>
              </div>
            </section>

            {/* Premium Login Shortcuts */}
            <section className="space-y-4">
               <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Akses Tim PortoSkill</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link to="/mentor-login" className="card p-6 bg-white hover:border-blue-500 transition-all flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Portal Mentor</h4>
                      <p className="text-xs text-slate-500 font-medium">Bantu orang lain belajar</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </Link>

                  <Link to="/team-login" className="card p-6 bg-white hover:border-red-500 transition-all flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <Code className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-900 group-hover:text-red-600 transition-colors">Team Developer</h4>
                      <p className="text-xs text-slate-500 font-medium">Akses internal pengembang</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
                  </Link>
               </div>
            </section>
          </div>

          {/* Right Column: Subscription */}
          <div className="space-y-8">
            <section className={cn(
              "card p-8 relative overflow-hidden",
              subscription?.isPremium ? "bg-slate-900 text-white" : "bg-white border-dashed border-2 border-slate-200"
            )}>
              {subscription?.isPremium && (
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Crown className="w-32 h-32" />
                </div>
              )}

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    subscription?.isPremium ? "bg-amber-500 text-white" : "bg-slate-100 text-slate-400"
                  )}>
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h3 className="font-bold tracking-tight">Status Berlangganan</h3>
                    <p className={cn("text-[10px] uppercase font-black tracking-widest", subscription?.isPremium ? "text-amber-400" : "text-slate-400")}>
                      {subscription?.isPremium ? 'Premium Active' : 'Free Basic Member'}
                    </p>
                  </div>
                </div>

                {subscription?.isPremium ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <div className="flex justify-between items-end">
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sisa Waktu</span>
                         <span className="text-xl font-bold">{subscription.daysLeft} Hari</span>
                       </div>
                       {/* Progress Bar */}
                       <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                         <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${progressPercent}%` }}
                           transition={{ duration: 1, ease: "easeOut" }}
                           className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
                         />
                       </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                       <div className="flex items-center gap-2">
                         <Clock className="w-4 h-4" />
                         Renewal: {new Date(subscription.endAt.toDate()).toLocaleDateString()}
                       </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      Upgrade ke Premium untuk akses project simulasi tak terbatas dan mentor review.
                    </p>
                    <Link to="/pricing" className="btn-primary w-full bg-blue-600 hover:bg-blue-500 shadow-xl shadow-blue-600/20">
                      Cek Harga Premium <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            </section>

            <section className="card p-6 bg-white space-y-4">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Menu Pengaturan</h3>
               <div className="space-y-1">
                  <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all group">
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                      <span className="text-sm font-bold text-slate-700">Keamanan Akun</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all group">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                      <span className="text-sm font-bold text-slate-700">Metode Pembayaran</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-all group">
                    <div className="flex items-center gap-3">
                      <History className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                      <span className="text-sm font-bold text-slate-700">Riwayat Transaksi</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </button>
               </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
