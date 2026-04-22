import { motion } from 'motion/react';
import Sidebar from '../components/Sidebar';
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  ChevronRight,
  Plus,
  Play,
  LayoutDashboard,
  FolderKanban,
  FileCode,
  User,
  Crown,
  BellRing,
  AlertTriangle,
  Zap,
  Star,
  Target as TargetIcon
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAuth } from '../services/AuthContext';
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function DashboardPage() {
  const { user, loading, subscription, userRole } = useAuth();
  const navigate = useNavigate();
  const [activeSubmissions, setActiveSubmissions] = useState<any[]>([]);
  const [projectsData, setProjectsData] = useState<Record<string, any>>({});
  const [stats, setStats] = useState({
    ongoing: 0,
    finished: 0,
    totalProgress: 0
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'submissions'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const subs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setActiveSubmissions(subs);

      // Fetch project details for these submissions
      const projectIds = [...new Set(subs.map((s: any) => s.projectId))];
      const pData: Record<string, any> = {};
      
      for (const pid of projectIds) {
        const pDoc = await getDoc(doc(db, 'projects', pid));
        if (pDoc.exists()) {
          pData[pid] = pDoc.data();
        }
      }
      setProjectsData(pData);

      // Calc stats
      const ongoing = subs.filter((s: any) => s.status === 'in-progress').length;
      const finished = subs.filter((s: any) => s.status === 'completed').length;
      setStats({
        ongoing,
        finished,
        totalProgress: subs.length > 0 ? Math.round((finished / subs.length) * 100) : 0
      });
    });

    return () => unsubscribe();
  }, [user]);

  if (loading || !user) return null;

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow lg:pl-64 p-6 md:p-10 mb-20 lg:mb-0 grid-bg font-display">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Halo, {user.displayName || 'User'}! 👋</h1>
            <p className="text-slate-700 text-sm font-medium">
              {stats.finished > 0 
                ? `Hebat! Kamu sudah menyelesaikan ${stats.finished} project simulasi.` 
                : "Semangat! Mulai project pertama kamu untuk membangun portofolio."}
            </p>
          </div>
          <div className="flex items-center gap-3">
             <div className="card p-3 flex items-center gap-3 bg-white shadow-sm border-slate-100">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shadow-blue-100">
                   <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">Total Score</div>
                  <div className="text-sm font-bold text-slate-900">{stats.totalProgress}% Selesai</div>
                </div>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
             {/* Recommended / Hero Project */}
             <section>
               <h2 className="text-[10px] font-black text-slate-400 mb-4 flex items-center justify-between uppercase tracking-[0.2em]">
                 Misi Rekomendasi
                 <Link to="/explore" className="text-[10px] text-blue-600 hover:underline">Lihat Semua</Link>
               </h2>
               <div className="card bg-slate-900 p-8 text-white relative overflow-hidden group border-none shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 transition-transform group-hover:scale-175 duration-700">
                    <TargetIcon className="w-40 h-40" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block shadow-lg shadow-blue-600/20">🔥 Trending</span>
                      {userRole !== 'user' && (
                        <span className="bg-white/10 text-white/60 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block">Staff Pick</span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 max-w-md tracking-tight leading-tight">Asah Skill & Bangun Portofolio Melalui Project Nyata</h3>
                    <p className="text-slate-400 text-sm mb-8 max-w-sm leading-relaxed font-medium">
                      Pilih project simulasi dari mentor industri dan dapatkan feedback profesional untuk setiap submisi kamu.
                    </p>
                    <Link
                      to="/explore"
                      className="btn-primary bg-blue-600 hover:bg-blue-500 text-sm px-8 shadow-xl shadow-blue-600/30 transition-all active:scale-[0.98] rounded-xl flex items-center w-fit"
                    >
                      <Play className="w-4 h-4 fill-current mr-2" />
                      Eksplorasi Project
                    </Link>
                  </div>
               </div>
             </section>

             {/* Recent Projects */}
             <section>
                <h2 className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-[0.2em]">Project Saya</h2>
                <div className="space-y-4">
                  {activeSubmissions.length === 0 ? (
                    <div className="card p-12 text-center bg-white border-dashed border-slate-200">
                       <FolderKanban className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                       <h4 className="text-slate-400 font-bold mb-1 uppercase text-xs tracking-widest">Belum ada project berjalan</h4>
                       <p className="text-slate-400 text-sm font-medium italic">Klik tombol Eksplorasi Project untuk memulai.</p>
                    </div>
                  ) : (
                    activeSubmissions.map((sub: any) => (
                      <ProjectRow
                        key={sub.id}
                        projectId={sub.projectId}
                        title={projectsData[sub.projectId]?.title || 'Memuat project...'}
                        status={sub.status === 'completed' ? 'Selesai' : 'Berjalan'}
                        progress={sub.status === 'completed' ? 100 : 50}
                        deadline={projectsData[sub.projectId]?.deadline || '-'}
                        grade={sub.grade}
                      />
                    ))
                  )}
                </div>
             </section>
          </div>

          <div className="space-y-8">
             {/* Subscription Info */}
             <section>
               <h2 className="text-[10px] font-black text-slate-900 mb-4 uppercase tracking-widest">Status Berlangganan</h2>
               {subscription?.isPremium ? (
                 <div className="card p-6 bg-white border-blue-100 shadow-lg shadow-blue-500/5 relative overflow-hidden">
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-50 rounded-full blur-2xl opacity-50" />
                    <div className="flex items-center gap-3 mb-6 relative">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                        <Crown className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 uppercase tracking-tight">Premium Plan</div>
                        <div className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Layanan Aktif</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-slate-400">Masa Berlaku</span>
                        <span className="text-slate-900">{subscription.daysLeft} Hari Lagi</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full transition-all duration-1000",
                            subscription.daysLeft <= 5 ? "bg-red-500 animate-pulse" : "bg-blue-600"
                          )} 
                          style={{ width: `${(subscription.daysLeft / 30) * 100}%` }} 
                        />
                      </div>
                    </div>

                    {subscription.daysLeft <= 5 && (
                      <div className="flex items-start gap-2 p-3 bg-red-50 rounded-xl text-[10px] text-red-600 font-medium mb-4">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Masa langgananmu hampir habis. Perbarui sekarang untuk akses penuh.</span>
                      </div>
                    )}

                    <Link to="/pricing" className="block w-full py-3 bg-slate-900 text-white text-center rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors">
                      Perbarui Layanan
                    </Link>
                 </div>
               ) : (
                 <div className="card p-6 bg-slate-100 border-dashed border-slate-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-white text-slate-400 rounded-xl flex items-center justify-center">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-tight">Free Plan</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Terbatas</div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6 italic">
                      Dapatkan akses ke semua project eksklusif dan sertifikat dengan upgrade ke Premium.
                    </p>
                    <Link to="/pricing" className="btn-primary w-full py-3 text-[10px] flex items-center justify-center gap-2 bg-blue-600 rounded-xl uppercase font-black tracking-widest">
                       Upgrade Sekarang <Crown className="w-3 h-3" />
                    </Link>
                 </div>
               )}
             </section>

             <section className="card p-8 bg-white border-slate-100">
                <h2 className="text-[10px] font-black text-slate-900 mb-6 uppercase tracking-widest">Target Minggu Ini</h2>
                <div className="space-y-5">
                   <TargetItem label="Selesaikan 1 Project" completed={stats.finished > 0} />
                   <TargetItem label="Update Profil Portfolio" completed={false} />
                   <TargetItem label="Review 1 Materi Belajar" completed={true} />
                </div>
                <button className="w-full mt-10 py-3 border border-dashed border-slate-200 rounded-xl text-slate-400 flex items-center justify-center gap-2 hover:border-slate-900 hover:text-slate-900 transition-all text-[10px] font-black uppercase tracking-widest">
                  <Plus className="w-4 h-4" /> Tambah Target
                </button>
             </section>

             <section className="card bg-blue-600 p-8 text-white border-none shadow-lg shadow-blue-500/20">
                <h2 className="text-lg font-bold mb-3 tracking-tight text-white">Butuh Bantuan?</h2>
                <p className="text-white/80 text-sm mb-6 leading-relaxed font-medium">
                  Mentor dan Tim Developer PortoSkill siap membantu kalau kamu menemui kendala.
                </p>
                <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-slate-50 transition-colors text-sm shadow-lg shadow-white/10">
                   Hubungi Support
                </button>
             </section>
          </div>
        </div>
      </main>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-3 px-8 z-50 flex justify-between items-center shadow-2xl">
        <MobileNavItem icon={LayoutDashboard} active />
        <MobileNavItem icon={TargetIcon} />
        <MobileNavItem icon={FolderKanban} />
        <MobileNavItem icon={User} />
      </div>
    </div>
  );
}

function ProjectRow({ projectId, title, status, progress, deadline, grade }: { projectId: string; title: string; status: string; progress: number; deadline: string; grade?: number }) {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => navigate(`/project/${projectId}`)}
      className="card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer bg-white group"
    >
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm",
          status === 'Selesai' ? "bg-green-50 text-green-600 shadow-green-100" : "bg-blue-50 text-blue-600 shadow-blue-100"
        )}>
          {status === 'Selesai' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
        </div>
        <div>
          <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm tracking-tight">{title}</h4>
          <div className="flex items-center gap-2 mt-1">
             <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{status}</span>
             {grade && <span className="px-1.5 py-0.5 bg-blue-600 text-white rounded text-[8px] font-black">NILAI: {grade}</span>}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:block w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={cn("h-full transition-all duration-1000", status === 'Selesai' ? "bg-green-500" : "bg-blue-600")} 
            style={{ width: `${progress}%` }} 
          />
        </div>
        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transition-all md:translate-x-0 translate-x-2" />
      </div>
    </div>
  );
}

function TargetItem({ label, completed }: { label: string; completed: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className={cn(
        "w-6 h-6 rounded-lg border flex items-center justify-center transition-all shadow-sm",
        completed ? "bg-blue-600 border-blue-600 text-white" : "border-slate-200 bg-slate-50"
      )}>
        {completed && <CheckCircle2 className="w-4 h-4" />}
      </div>
      <span className={cn("text-xs font-bold", completed ? "text-slate-400 line-through" : "text-slate-700")}>
        {label}
      </span>
    </div>
  );
}

function MobileNavItem({ icon: Icon, active = false }: { icon: any; active?: boolean }) {
  return (
    <button className={cn(
      "p-3 rounded-2xl transition-all",
      active ? "bg-slate-900 text-white shadow-xl shadow-slate-900/40" : "text-slate-400 hover:text-slate-600"
    )}>
      <Icon className="w-5 h-5" />
    </button>
  );
}
