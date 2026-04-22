import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  ArrowRight, 
  Search, 
  Palette, 
  TrendingUp, 
  PenTool, 
  Briefcase, 
  Code,
  LayoutGrid,
  Zap,
  Target,
  Clock,
  User,
  Star,
  Loader2
} from 'lucide-react';
import { ALL_SKILLS, CATEGORIES } from '../constants/skills';
import { cn } from '../lib/utils';

const ICON_MAP: Record<string, any> = {
  Palette,
  TrendingUp,
  PenTool,
  Briefcase,
  Code
};

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<'skills' | 'simulation'>('simulation');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [simulationProjects, setSimulationProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setSimulationProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredSkills = ALL_SKILLS.filter(skill => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredSimulations = simulationProjects.filter(project => {
    const matchesCategory = activeCategory === 'all' || project.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col grid-bg">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-6 font-display">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-2">
                <Star className="w-3 h-3 fill-current" />
                Eksplorasi Karier
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                Temukan Passion & <span className="text-blue-600">Bangun Portofolio</span>
              </h1>
              <p className="text-slate-700 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
                Pilih antara kurikulum belajar terstruktur atau langsung terjun ke simulasi project nyata dari mentor profesional.
              </p>
            </motion.div>
          </div>

          {/* Toggle Tabs */}
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 w-fit mx-auto mb-12 shadow-sm">
             <button 
              onClick={() => setActiveTab('simulation')}
              className={cn(
                "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === 'simulation' ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-900"
              )}
             >
                <Zap className={cn("w-4 h-4", activeTab === 'simulation' ? "fill-current" : "")} />
                Project Simulasi
             </button>
             <button 
              onClick={() => setActiveTab('skills')}
              className={cn(
                "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === 'skills' ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-900"
              )}
             >
                <Target className="w-4 h-4" />
                Alur Belajar (Lama)
             </button>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-6 mb-12 items-center">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text"
                placeholder={activeTab === 'skills' ? "Cari skill belajar..." : "Cari project simulasi..."}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex bg-white p-1 rounded-2xl border border-slate-200 overflow-x-auto w-full md:w-auto scrollbar-hide">
              <FilterButton 
                active={activeCategory === 'all'} 
                onClick={() => setActiveCategory('all')}
                label="Semua"
              />
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <FilterButton 
                  key={key}
                  active={activeCategory === key}
                  onClick={() => setActiveCategory(key)}
                  label={cat.title.split(' ')[0]}
                />
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {activeTab === 'skills' ? (
                <>
                  {filteredSkills.map((skill, idx) => (
                    <SkillCard key={skill.id} skill={skill} index={idx} />
                  ))}
                </>
              ) : (
                <>
                  {loading ? (
                    <div className="col-span-full py-20 flex justify-center">
                      <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
                    </div>
                  ) : filteredSimulations.length > 0 ? (
                    filteredSimulations.map((project, idx) => (
                      <SimulationCard key={project.id} project={project} index={idx} />
                    ))
                  ) : (
                    <div className="col-span-full py-20 text-center">
                      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <LayoutGrid className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Project tidak ditemukan</h3>
                      <p className="text-slate-500">Belum ada project simulasi di kategori ini.</p>
                    </div>
                  )}
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function FilterButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
        active ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
      )}
    >
      {label}
    </button>
  );
}

function SkillCard({ skill, index }: { skill: any; index: number }) {
  const categoryInfo = CATEGORIES[skill.category];
  const Icon = ICON_MAP[categoryInfo.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link 
        to={`/program/${skill.category}`}
        className="card p-8 group hover:border-blue-500 transition-all block h-full relative overflow-hidden bg-white shadow-xl shadow-slate-200/50"
      >
        <div className={cn("inline-flex w-12 h-12 rounded-xl items-center justify-center mb-6 text-white shadow-lg shadow-current/20", categoryInfo.color)}>
          <Icon className="w-6 h-6" />
        </div>
        
        <div className="space-y-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
              {categoryInfo.title}
            </span>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
              {skill.name}
            </h3>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 font-medium">
            {skill.description}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <span className="text-blue-600 font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
            Lihat Kurikulum <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function SimulationCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link 
        to={`/project/${project.id}`}
        className="card p-8 group hover:border-blue-600 transition-all block h-full relative overflow-hidden bg-white shadow-xl shadow-slate-200/50"
      >
        <div className="flex justify-between items-start mb-6">
           <div className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              {project.category}
           </div>
           <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              HOT
           </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">
              {project.title}
            </h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
               <User className="w-4 h-4 text-blue-400" />
               Mentor: {project.creatorName}
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
               <Clock className="w-4 h-4 text-blue-400" />
               Deadline: {project.deadline}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-50 flex items-center justify-between">
           <span className="text-blue-600 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
              Kerjakan Sekarang <ArrowRight className="w-4 h-4" />
           </span>
        </div>
      </Link>
    </motion.div>
  );
}
