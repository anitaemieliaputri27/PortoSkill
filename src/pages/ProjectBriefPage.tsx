import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';
import { 
  doc, 
  getDoc, 
  setDoc, 
  serverTimestamp, 
  onSnapshot 
} from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  ArrowLeft,
  Send,
  Paperclip,
  Info,
  Calendar,
  User,
  AlertCircle,
  CheckCircle2,
  Bookmark,
  Zap,
  Target as TargetIcon,
  Loader2,
  Trophy
} from 'lucide-react';

export default function ProjectBriefPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [submission, setSubmission] = useState<any>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [workContent, setWorkContent] = useState('');
  const [workNotes, setWorkNotes] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!id || !user) return;

    // Fetch Project Data
    const fetchProject = async () => {
      try {
        const docRef = doc(db, 'projects', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProject({ id: docSnap.id, ...docSnap.data() });
        } else {
          setError('Project tidak ditemukan.');
        }
      } catch (err: any) {
        setError('Gagal memuat project: ' + err.message);
      }
    };

    fetchProject();

    // Listen to User Submission Status
    const subId = `${user.uid}_${id}`;
    const unsubscribeSub = onSnapshot(doc(db, 'submissions', subId), (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setSubmission(data);
        if (data.status === 'completed') {
          setIsSubmitted(true);
        }
      }
    });

    return () => unsubscribeSub();
  }, [id, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) return;
    
    setIsSubmitting(true);
    try {
      const subId = `${user.uid}_${id}`;
      await setDoc(doc(db, 'submissions', subId), {
        projectId: id,
        userId: user.uid,
        userName: user.displayName || 'User',
        content: workContent,
        notes: workNotes,
        status: 'in-progress',
        progress: 100, // Mark as submitted fully for now
        updatedAt: serverTimestamp(),
      }, { merge: true });
      
      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>;

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center grid-bg">
         <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="max-w-md w-full"
         >
           <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 mx-auto shadow-lg shadow-green-200">
             <CheckCircle2 className="w-12 h-12" />
           </div>
           <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Project Terkirim!</h2>
           <p className="text-slate-600 mb-8 leading-relaxed font-medium">
             Kerja bagus! Mentor akan mengevaluasi hasil kerjamu. Kamu bisa melihat feedback dan nilai di dashboard nanti.
           </p>
           
           {submission?.feedback && (
             <div className="bg-blue-50/50 p-6 rounded-2xl mb-8 text-left border border-blue-100 shadow-sm">
               <div className="flex items-center gap-2 mb-3">
                 <Trophy className="w-5 h-5 text-yellow-500" />
                 <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Feedback Mentor</p>
               </div>
               <p className="text-slate-700 text-sm italic leading-relaxed font-medium">"{submission.feedback}"</p>
               {submission.grade && (
                  <div className="mt-6 pt-4 border-t border-blue-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-500">Nilai Akhir:</span>
                    <span className="text-3xl font-black text-blue-600">{submission.grade}<span className="text-lg text-slate-300">/100</span></span>
                  </div>
               )}
             </div>
           )}
           
           <button
             onClick={() => navigate('/dashboard')}
             className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]"
           >
             Kembali ke Dashboard
           </button>
         </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center grid-bg">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">{error}</h2>
          <p className="text-slate-500 max-w-sm mx-auto">Kami tidak dapat menemukan project yang kamu cari atau terjadi masalah koneksi.</p>
        </div>
        <Link to="/explore" className="btn-primary bg-slate-900 px-8 py-3 rounded-xl">Cari Project Lain</Link>
      </div>
    );
  }

  if (!project) return <div className="min-h-screen flex items-center justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>;

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-100 z-50 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/explore" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>
          <div className="flex items-center gap-3">
             <div className="hidden sm:block w-2 h-2 rounded-full bg-red-500 animate-pulse" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">DEADLINE: {project.deadline}</span>
          </div>
          <div className="w-8" />
        </div>
      </nav>

      <main className="flex-grow pt-24 pb-20 px-6">
        <div className="container mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100">
               <div className="flex items-center gap-3 mb-8">
                  <div className="px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold uppercase rounded tracking-widest flex items-center gap-2">
                    <Zap className="w-3 h-3 fill-current" /> Simulation Project
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Kategori: {project.category}</div>
               </div>
               <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 tracking-tight leading-tight">{project.title}</h1>

               <div className="space-y-10 text-slate-700 leading-relaxed font-medium">
                  <div>
                    <h3 className="text-slate-900 font-bold text-xl mb-4 flex items-center gap-3">
                       <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                          <Info className="w-4 h-4" />
                       </div>
                       Latar Belakang
                    </h3>
                    <p className="text-slate-600">{project.description}</p>
                  </div>

                  <div>
                     <h3 className="text-slate-900 font-bold text-xl mb-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                          <TargetIcon className="w-4 h-4" />
                        </div>
                        Tujuan Project
                     </h3>
                     <p className="text-slate-600">{project.goal}</p>
                  </div>

                  {project.todo && project.todo.length > 0 && (
                    <div>
                       <h3 className="text-slate-900 font-bold text-xl mb-4 flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                             <Bookmark className="w-4 h-4" />
                          </div>
                          Langkah Kerja
                       </h3>
                       <ul className="space-y-3">
                          {project.todo.map((item: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-4 p-5 bg-slate-50/50 rounded-2xl border border-slate-100 text-sm group hover:bg-white hover:shadow-md transition-all">
                               <div className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 shadow-lg shadow-blue-200">
                                 {idx + 1}
                               </div>
                               <span className="text-slate-700">{item}</span>
                            </li>
                          ))}
                       </ul>
                    </div>
                  )}
               </div>
            </section>

            <section className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100">
               <h3 className="text-slate-900 font-bold text-xl mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                    <Send className="w-4 h-4" />
                  </div>
                  Submit Hasil Kerjamu
               </h3>
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Link Hasil Kerja (Figma/Drive/Public URL)</label>
                    <input
                      required
                      type="url"
                      placeholder="https://tugas-kamu.com/..."
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm font-medium"
                      value={workContent}
                      onChange={e => setWorkContent(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Catatan Penjelasan (Opsional)</label>
                    <textarea
                      rows={4}
                      placeholder="Jelaskan secara singkat konsep atau metode yang kamu gunakan..."
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm font-medium"
                      value={workNotes}
                      onChange={e => setWorkNotes(e.target.value)}
                    />
                  </div>
                  <button
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 active:scale-[0.98]"
                  >
                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Kirim Hasil Kerja <Send className="w-5 h-5" /></>}
                  </button>
               </form>
            </section>
          </div>

          <aside className="space-y-8">
             <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 -scale-x-100">
                  <User className="w-40 h-40" />
                </div>
                <h4 className="font-bold border-b border-white/10 pb-4 mb-6 uppercase tracking-widest text-[10px] opacity-40">Diterbitkan Oleh</h4>
                <div className="space-y-6 relative z-10">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg shadow-blue-600/20">
                        {project.creatorName?.[0]}
                      </div>
                      <div>
                        <p className="font-bold text-lg">{project.creatorName}</p>
                        <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">{project.creatorRole}</p>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm">
                         <Calendar className="w-4 h-4 text-blue-400" />
                         <span className="text-slate-400 font-medium">Liris: {new Date(project.createdAt?.toDate()).toLocaleDateString()}</span>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-3 flex items-center gap-2">
                           <Zap className="w-3 h-3 fill-current" /> Tip Mentor:
                        </p>
                        <p className="text-sm italic text-slate-300 leading-relaxed font-medium">
                          "Fokuslah pada kualitas output dan jangan lupa untuk menjelaskan alasan dibalik setiap keputusan desain/strategi kamu."
                        </p>
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="p-6 text-center">
               <Link to="/explore" className="text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-slate-900 transition-colors">
                  Cari Project Lain
               </Link>
             </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
