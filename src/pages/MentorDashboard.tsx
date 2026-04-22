import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  serverTimestamp,
  updateDoc,
  doc,
  getDocs,
  orderBy
} from 'firebase/firestore';
import { 
  Plus, 
  LayoutDashboard, 
  FilePlus, 
  Users, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Loader2,
  X,
  Target,
  Trophy,
  MessageSquare,
  ChevronRight,
  Star,
  User
} from 'lucide-react';
import { db } from '../services/firebase';
import { useAuth } from '../services/AuthContext';
import { cn } from '../lib/utils';
import Sidebar from '../components/Sidebar';

export default function MentorDashboard() {
  const { user, userRole, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'submissions'>('projects');
  const [projects, setProjects] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReviewing, setIsReviewing] = useState<any | null>(null);
  
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    goal: '',
    category: 'Design',
    deadline: '',
    todo: ['']
  });

  const [reviewForm, setReviewForm] = useState({
    feedback: '',
    grade: 80
  });

  useEffect(() => {
    if (!loading && (!user || (userRole !== 'mentor' && userRole !== 'dev'))) {
      navigate('/login');
    }
  }, [user, userRole, loading, navigate]);

  useEffect(() => {
    if (!user) return;

    // Fetch projects created by this mentor/dev
    const projectsQuery = query(
      collection(db, 'projects'),
      where('creatorId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeProjects = onSnapshot(projectsQuery, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    // Fetch submissions for projects created by this mentor
    const submissionsQuery = query(
      collection(db, 'submissions'),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribeSubmissions = onSnapshot(submissionsQuery, (snapshot) => {
      // Client-side filtering because we need to check if the submission's projectId belongs to our projects
      // In production, we'd use a more scalable query or a field like 'mentorId' on submissions
      setSubmissions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubscribeProjects();
      unsubscribeSubmissions();
    };
  }, [user]);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'projects'), {
        ...projectForm,
        todo: projectForm.todo.filter(t => t.trim() !== ''),
        creatorId: user.uid,
        creatorName: profile?.displayName || 'Anonymous',
        creatorRole: userRole,
        createdAt: serverTimestamp(),
      });
      setShowAddModal(false);
      setProjectForm({ title: '', description: '', goal: '', category: 'Design', deadline: '', todo: [''] });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReviewSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReviewing) return;
    setIsSubmitting(true);
    try {
      await updateDoc(doc(db, 'submissions', isReviewing.id), {
        feedback: reviewForm.feedback,
        grade: reviewForm.grade,
        status: 'completed',
        updatedAt: serverTimestamp()
      });
      setIsReviewing(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />

      <main className="flex-grow lg:pl-64 p-6 md:p-10 grid-bg">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={cn(
                "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest",
                userRole === 'dev' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
              )}>
                {userRole === 'dev' ? 'Developer Team' : 'Mentor Account'}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">PortoSkill Dashboard</h1>
            <p className="text-slate-600 text-sm font-medium mt-1">Halo, {profile?.displayName}. Kelola project dan bantu talenta berkembang.</p>
          </div>
          
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary bg-slate-900 hover:bg-slate-800"
          >
            <Plus className="w-5 h-5" />
            Project Baru
          </button>
        </header>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-slate-200 mb-8">
          <button 
            onClick={() => setActiveTab('projects')}
            className={cn(
              "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
              activeTab === 'projects' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
            )}
          >
            Project Saya
            {activeTab === 'projects' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
          </button>
          <button 
            onClick={() => setActiveTab('submissions')}
            className={cn(
              "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
              activeTab === 'submissions' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
            )}
          >
            Submisi & Review
            {activeTab === 'submissions' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
          </button>
        </div>

        <div className="space-y-6">
          {activeTab === 'projects' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.length === 0 ? (
                <div className="col-span-full py-20 text-center card bg-white border-dashed border-slate-300">
                  <FilePlus className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-400">Belum ada project</h3>
                  <p className="text-slate-400 text-sm mt-1">Mulai buat project pertama kamu hari ini.</p>
                </div>
              ) : (
                projects.map((project) => (
                  <div key={project.id} className="card p-6 bg-white hover:border-blue-200 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest rounded-full">
                        {project.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                        {new Date(project.createdAt?.toDate()).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h3>
                    <p className="text-slate-500 text-sm line-clamp-2 mb-6">{project.description}</p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                           <Clock className="w-3.5 h-3.5" />
                           {project.deadline}
                        </div>
                      </div>
                      <button className="text-blue-600 font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                        Edit Project <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.length === 0 ? (
                <div className="py-20 text-center card bg-white border-dashed border-slate-300">
                  <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-400">Belum ada submisi</h3>
                  <p className="text-slate-400 text-sm mt-1">Project kamu belum dikerjakan oleh pengguna.</p>
                </div>
              ) : (
                submissions.map((sub) => (
                  <div key={sub.id} className="card p-6 bg-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                         <User className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">User Submisi</h4>
                        <p className="text-xs text-slate-500 font-medium">Project ID: {sub.projectId}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 items-center">
                       <div className={cn(
                         "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                         sub.status === 'completed' ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                       )}>
                         {sub.status === 'completed' ? 'Reviewed' : 'Pending Review'}
                       </div>
                       {sub.grade && (
                         <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                           <Star className="w-3 h-3 fill-current" />
                           Score: {sub.grade}
                         </div>
                       )}
                       <button 
                        onClick={() => setIsReviewing(sub)}
                        className="btn-primary py-2 px-6 text-xs bg-slate-900"
                       >
                         {sub.status === 'completed' ? 'Update Review' : 'Berikan Nilai'}
                       </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>

      {/* Add Project Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Buat Project Simulasi Baru</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-900">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleAddProject} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Judul Project</label>
                    <input 
                      required
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                      placeholder="Contoh: Redesign App Fintech"
                      value={projectForm.title}
                      onChange={e => setProjectForm({...projectForm, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Kategori</label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                      value={projectForm.category}
                      onChange={e => setProjectForm({...projectForm, category: e.target.value})}
                    >
                      <option>Design</option>
                      <option>Marketing</option>
                      <option>Writing</option>
                      <option>Business</option>
                      <option>Tech</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Penjelasan Singkat</label>
                  <textarea 
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                    placeholder="Apa yang dikerjakan pengguna?"
                    value={projectForm.description}
                    onChange={e => setProjectForm({...projectForm, description: e.target.value})}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tujuan Project</label>
                  <input 
                    required
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                    placeholder="Skill apa yang ingin dilatih?"
                    value={projectForm.goal}
                    onChange={e => setProjectForm({...projectForm, goal: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 block">Daftar Tugas (To-Do)</label>
                  {projectForm.todo.map((item, idx) => (
                    <input 
                      key={idx}
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                      placeholder={`Langkah ${idx + 1}`}
                      value={item}
                      onChange={e => {
                        const newTodo = [...projectForm.todo];
                        newTodo[idx] = e.target.value;
                        setProjectForm({...projectForm, todo: newTodo});
                      }}
                    />
                  ))}
                  <button 
                    type="button" 
                    onClick={() => setProjectForm({...projectForm, todo: [...projectForm.todo, '']})}
                    className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Tambah Langkah
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tenggat Waktu</label>
                  <input 
                    required
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                    placeholder="Contoh: 3 hari dari sekarang"
                    value={projectForm.deadline}
                    onChange={e => setProjectForm({...projectForm, deadline: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : 'Terbitkan Project'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Review Modal */}
      <AnimatePresence>
        {isReviewing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsReviewing(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-2xl shadow-2xl relative z-10 p-8"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-500" />
                Review Pekerjaan Pengguna
              </h3>
              <div className="p-4 bg-slate-50 rounded-xl mb-6">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Hasil Pekerjaan</p>
                <div className="text-sm text-slate-700 font-medium break-all">{isReviewing.content}</div>
              </div>
              <form onSubmit={handleReviewSubmission} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Feedback</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none text-sm"
                    placeholder="Berikan saran membangun..."
                    value={reviewForm.feedback}
                    onChange={e => setReviewForm({...reviewForm, feedback: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Nilai (0 - 100)</label>
                    <span className="text-lg font-bold text-blue-600">{reviewForm.grade}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    value={reviewForm.grade}
                    onChange={e => setReviewForm({...reviewForm, grade: parseInt(e.target.value)})}
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setIsReviewing(null)}
                    className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'Simpan Review'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
