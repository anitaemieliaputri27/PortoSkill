import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ArrowLeft,
  Star,
  Clock,
  Layout,
  Play,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { cn } from '../lib/utils';

const PROGRAMS: Record<string, any> = {
  design: {
    title: 'Design & Creative',
    desc: 'Pelajari UI/UX Design, Graphic Design, dan Visual Branding dengan simulasi project nyata.',
    level: 'Beginner to Intermediate',
    totalProjects: 12,
    projects: [
      { id: '1', title: 'Redesign Landing Page Fintech', difficulty: 'Easy', time: '4h', slug: 'redesign-fintech', locked: false },
      { id: '2', title: 'Logo Design Brand Coffee Shop', difficulty: 'Medium', time: '6h', slug: 'logo-coffee', locked: false },
      { id: '3', title: 'App Interface for Healthy Food', difficulty: 'Medium', time: '8h', slug: 'app-food', locked: true },
      { id: '4', title: 'Design System for E-commerce', difficulty: 'Hard', time: '12h', slug: 'design-system', locked: true },
    ]
  }
};

export default function ProgramPage() {
  const { id = 'design' } = useParams();
  const program = PROGRAMS[id] || PROGRAMS.design;

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow lg:pl-64 p-6 md:p-10 mb-20 lg:mb-0 grid-bg">
        <header className="mb-12">
          <Link to="/dashboard" className="mb-6 inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-bold text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-4">
            <div className="max-w-2xl">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-2 block">Learning Path</span>
              <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">{program.title}</h1>
              <p className="text-slate-500 text-lg leading-relaxed">{program.desc}</p>
            </div>
            <div className="flex gap-4">
              <div className="card px-6 py-4 flex flex-col items-center">
                 <span className="text-2xl font-bold text-slate-900">{program.totalProjects}</span>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Missions</span>
              </div>
              <div className="card px-6 py-4 flex flex-col items-center">
                 <span className="text-2xl font-bold text-slate-900">4.8</span>
                 <div className="flex gap-1">
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                   <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                 </div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6">
           <h2 className="text-lg font-bold text-slate-900 mb-2 uppercase tracking-wider">Mission List</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
             {program.projects.map((project: any) => (
                <div
                  key={project.id}
                  className={cn(
                    "card p-8 flex flex-col group transition-all",
                    project.locked ? "opacity-75" : "hover:border-blue-300"
                  )}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      project.locked ? "bg-slate-100 text-slate-400" : "bg-blue-50 text-blue-600"
                    )}>
                      {project.locked ? <Lock className="w-6 h-6" /> : <Layout className="w-6 h-6" />}
                    </div>
                    {project.locked && <span className="bg-slate-100 text-slate-500 text-[10px] uppercase font-bold px-2 py-1 rounded tracking-widest">Premium</span>}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors tracking-tight">{project.title}</h3>

                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">
                     <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {project.time}</span>
                     <span className="w-1 h-1 rounded-full bg-slate-300" />
                     <span>{project.difficulty}</span>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-50">
                    {project.locked ? (
                      <button className="w-full bg-slate-100 text-slate-400 py-4 rounded-xl font-bold flex items-center justify-center gap-2 cursor-not-allowed text-xs uppercase tracking-widest">
                        <Lock className="w-4 h-4" />
                        Unlock Premium
                      </button>
                    ) : (
                      <Link
                        to={`/project/${project.slug}`}
                        className="btn-primary w-full py-4 text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        Start Mission
                      </Link>
                    )}
                  </div>
                </div>
             ))}
           </div>
        </section>

        <section className="mt-16 card bg-slate-900 p-10 text-white relative overflow-hidden border-none shadow-2xl">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                <h2 className="text-2xl font-bold mb-2 tracking-tight">Ingin sertifikat yang diakui HR?</h2>
                <p className="text-slate-400 text-sm leading-relaxed">Selesaikan semua project di bidang ini dan dapatkan sertifikat verifikasi PortoSkill.</p>
              </div>
              <Link to="/premium" className="btn-primary bg-blue-600 whitespace-nowrap px-10 py-4">
                Dapatkan Premium
              </Link>
           </div>
        </section>
      </main>

      {/* Mobile Nav Dummy */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 px-8 z-50 flex justify-between items-center bg-white/80 backdrop-blur-lg">
          <div className="p-3 text-slate-400 hover:text-brand-primary"><Layout className="w-6 h-6" /></div>
          <div className="p-3 bg-brand-primary text-white rounded-xl"><Star className="w-6 h-6" /></div>
          <div className="p-3 text-slate-400 hover:text-brand-primary"><CheckCircle2 className="w-6 h-6" /></div>
      </div>
    </div>
  );
}
