import { motion } from 'motion/react';
import Sidebar from '../components/Sidebar';
import {
  Share2,
  Download,
  Eye,
  ExternalLink,
  Plus,
  Trash2,
  FileText
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ReactNode, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';

const COMPLETED_PROJECTS = [
  {
    id: '1',
    title: 'Brand Identity Design - Coffee Local',
    category: 'Design',
    date: '12 April 2026',
    image: 'https://picsum.photos/seed/coffee/400/300',
    grade: 'A+',
    link: '#'
  },
  {
    id: '2',
    title: 'Social Media Strategy & Content',
    category: 'Marketing',
    date: '05 April 2026',
    image: 'https://picsum.photos/seed/social/400/300',
    grade: 'A',
    link: '#'
  }
];

export default function PortfolioPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow lg:pl-72 p-6 md:p-10 mb-20 lg:mb-0">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-secondary mb-2 uppercase tracking-tight">Portofolio Saya</h1>
            <p className="text-slate-500">Hasil kerja nyata yang siap kamu tunjukkan ke calon perusahaan.</p>
          </div>
          <div className="flex gap-4">
             <button className="bg-white border-2 border-slate-100 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all text-slate-700">
               <Download className="w-4 h-4" />
               Download CV
             </button>
             <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-primary/30 flex items-center gap-2 hover:bg-brand-secondary transition-all">
               <Share2 className="w-4 h-4" />
               Bagikan Portofolio
             </button>
          </div>
        </header>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <PortfolioStat label="Project Selesai" value="12" icon={<FileText className="text-brand-primary" />} />
           <PortfolioStat label="Nilai Rata-rata" value="A" icon={<div className="text-brand-primary font-bold">A</div>} />
           <PortfolioStat label="Level Keahlian" value="Upper Mid" icon={<div className="text-brand-primary font-bold">L3</div>} />
        </div>

        {/* Portfolio Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {COMPLETED_PROJECTS.map((project) => (
             <motion.div
               key={project.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm group hover:shadow-xl transition-all"
             >
               <div className="h-64 relative overflow-hidden">
                 <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                   {project.category}
                 </div>
                 <div className="absolute top-4 right-4 bg-brand-secondary text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold shadow-lg">
                   {project.grade}
                 </div>
                 {/* Overlay Actions */}
                 <div className="absolute inset-0 bg-brand-secondary/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-secondary hover:bg-brand-primary hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 duration-300">
                       <Eye className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-secondary hover:bg-brand-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                       <ExternalLink className="w-5 h-5" />
                    </button>
                 </div>
               </div>
               <div className="p-8">
                 <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                       <h3 className="text-xl font-bold text-brand-secondary mb-1">{project.title}</h3>
                       <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Selesai pada {project.date}</p>
                    </div>
                 </div>
                 <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">P</div>
                       <span className="text-xs font-bold text-slate-500">Verified by PortoSkill</span>
                    </div>
                    <button className="text-slate-300 hover:text-red-500 transition-colors">
                       <Trash2 className="w-4 h-4" />
                    </button>
                 </div>
               </div>
             </motion.div>
           ))}

           {/* Empty / Add more card */}
           <div className="bg-slate-100 border-4 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-slate-400 min-h-[400px] group cursor-pointer hover:bg-slate-200 hover:border-brand-primary/30 transition-all">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                 <Plus className="w-8 h-8" />
              </div>
              <p className="font-bold text-slate-500">Lanjutkan Belajar</p>
              <p className="text-sm">Selesaikan misi baru untuk isi portofolio</p>
           </div>
        </section>
      </main>
    </div>
  );
}

function PortfolioStat({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
       <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center text-xl">
         {icon}
       </div>
       <div>
         <div className="text-2xl font-bold text-brand-secondary tracking-tight">{value}</div>
         <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{label}</div>
       </div>
    </div>
  );
}
