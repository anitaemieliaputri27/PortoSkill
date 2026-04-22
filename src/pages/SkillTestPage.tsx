import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2, Target, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const QUESTIONS = [
  {
    id: 1,
    question: "Kalau kamu dikasih tugas baru yang belum pernah kamu lakukan, biasanya kamu:",
    options: [
      { id: 'a', label: 'Coba lihat contoh dulu biar ada gambaran', category: 'design' },
      { id: 'b', label: 'Cari tahu cara biar hasilnya bisa menarik perhatian', category: 'marketing' },
      { id: 'c', label: 'Mencoba menuliskan ide kamu dulu', category: 'writing' },
      { id: 'd', label: 'Membagi tugas jadi langkah kecil supaya rapi', category: 'business' },
      { id: 'e', label: 'Mencari cara kerja sistemnya dulu', category: 'tech' },
    ]
  },
  {
    id: 2,
    question: "Kamu lebih nyaman kerja dalam kondisi:",
    options: [
      { id: 'a', label: 'Ada kebebasan bereksperimen', category: 'design' },
      { id: 'b', label: 'Ada target hasil yang jelas', category: 'marketing' },
      { id: 'c', label: 'Bisa menuangkan ide sendiri', category: 'writing' },
      { id: 'd', label: 'Semua terstruktur dengan jelas', category: 'business' },
      { id: 'e', label: 'Ada tantangan untuk dipecahkan', category: 'tech' },
    ]
  },
  {
    id: 3,
    question: "Kalau lihat sesuatu yang menarik di internet, kamu biasanya:",
    options: [
      { id: 'a', label: 'Perhatikan tampilannya', category: 'design' },
      { id: 'b', label: 'Mikir kenapa bisa ramai', category: 'marketing' },
      { id: 'c', label: 'Fokus ke isi pesannya', category: 'writing' },
      { id: 'd', label: 'Penasaran cara kerjanya di balik layar', category: 'tech' },
      { id: 'e', label: 'Mikir gimana cara bikin lebih efektif', category: 'business' },
    ]
  },
  {
    id: 4,
    question: "Dalam kerja kelompok, kamu lebih sering:",
    options: [
      { id: 'a', label: 'Ikut bantu bagian yang butuh kreativitas', category: 'design' },
      { id: 'b', label: 'Ikut mikirin strategi', category: 'marketing' },
      { id: 'c', label: 'Bantu menyusun kata atau ide', category: 'writing' },
      { id: 'd', label: 'Mengatur jalannya kerja', category: 'business' },
      { id: 'e', label: 'Menyelesaikan bagian teknis', category: 'tech' },
    ]
  },
  {
    id: 5,
    question: "Kamu lebih suka aktivitas yang:",
    options: [
      { id: 'a', label: 'Visual dan kreatif', category: 'design' },
      { id: 'b', label: 'Punya tujuan jelas dan hasil nyata', category: 'marketing' },
      { id: 'c', label: 'Bebas mengekspresikan ide', category: 'writing' },
      { id: 'd', label: 'Rapi dan teratur', category: 'business' },
      { id: 'e', label: 'Logis dan menantang', category: 'tech' },
    ]
  },
  {
    id: 6,
    question: "Kalau menghadapi masalah, kamu biasanya:",
    options: [
      { id: 'a', label: 'Cari inspirasi dari yang sudah ada', category: 'design' },
      { id: 'b', label: 'Pikirkan cara paling efektif untuk hasil terbaik', category: 'marketing' },
      { id: 'c', label: 'Coba jelaskan masalahnya dengan kata-kata', category: 'writing' },
      { id: 'd', label: 'Susun langkah penyelesaian', category: 'business' },
      { id: 'e', label: 'Analisis penyebabnya', category: 'tech' },
    ]
  },
  {
    id: 7,
    question: "Kamu lebih cepat bosan kalau:",
    options: [
      { id: 'a', label: 'Tidak bisa bereksplorasi', category: 'design' },
      { id: 'b', label: 'Tidak ada tujuan jelas', category: 'marketing' },
      { id: 'c', label: 'Tidak bisa mengeluarkan ide', category: 'writing' },
      { id: 'd', label: 'Semua terasa berantakan', category: 'business' },
      { id: 'e', label: 'Tidak ada tantangan', category: 'tech' },
    ]
  },
  {
    id: 8,
    question: "Kamu merasa lebih puas kalau:",
    options: [
      { id: 'a', label: 'Hasilnya terlihat bagus', category: 'design' },
      { id: 'b', label: 'Hasilnya berhasil mencapai target', category: 'marketing' },
      { id: 'c', label: 'Bisa menyampaikan sesuatu dengan jelas', category: 'writing' },
      { id: 'd', label: 'Semua berjalan sesuai rencana', category: 'business' },
      { id: 'e', label: 'Masalah berhasil diselesaikan', category: 'tech' },
    ]
  },
  {
    id: 9,
    question: "Kamu lebih tertarik dengan aktivitas yang:",
    options: [
      { id: 'a', label: 'Melibatkan visual atau tampilan', category: 'design' },
      { id: 'b', label: 'Mengatur strategi', category: 'marketing' },
      { id: 'c', label: 'Mengolah kata atau ide', category: 'writing' },
      { id: 'd', label: 'Mengatur sistem kerja', category: 'business' },
      { id: 'e', label: 'Memahami cara kerja sesuatu', category: 'tech' },
    ]
  },
  {
    id: 10,
    question: "Kalau belajar sesuatu hal baru, kamu lebih suka:",
    options: [
      { id: 'a', label: 'Melihat contoh lalu mencoba', category: 'design' },
      { id: 'b', label: 'Memahami tujuan akhirnya', category: 'marketing' },
      { id: 'c', label: 'Menjelaskan kembali dengan kata-kata', category: 'writing' },
      { id: 'd', label: 'Mengikuti langkah yang jelas', category: 'business' },
      { id: 'e', label: 'Mencoba dan mencari tahu sendiri', category: 'tech' },
    ]
  }
];

export default function SkillTestPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const navigate = useNavigate();

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  const handleSelect = (categoryId: string) => {
    setAnswers({ ...answers, [currentStep]: categoryId });
    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const counts: Record<string, number> = {};
      Object.values(answers).forEach((cat: string) => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
      const topCategory = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as string;
      setResult(topCategory);
      setIsCalculating(false);
    }, 2000);
  };

  if (result) {
    return <TestResult category={result} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 grid-bg">
      <div className="w-full max-w-2xl">
        <button
          onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate('/')}
          className="mb-8 flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors font-bold text-sm uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          {currentStep > 0 ? 'Kembali' : 'Keluar'}
        </button>

        <div className="card p-8 md:p-12 relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-blue-600 transition-all duration-500"
            />
          </div>

          {isCalculating ? (
            <div className="py-20 flex flex-col items-center gap-6">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
              <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Menganalisis Jawabanmu...</h2>
                <p className="text-slate-700 text-sm font-medium">Mencocokkan profilmu dengan simulasi kami.</p>
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-blue-600 font-bold text-[10px] uppercase tracking-widest mb-4 block">
                  Question {currentStep + 1} of {QUESTIONS.length}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mb-10 leading-tight">
                  {QUESTIONS[currentStep].question}
                </h2>

                <div className="space-y-3">
                  {QUESTIONS[currentStep].options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(option.category)}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group flex items-center justify-between",
                        answers[currentStep] === option.category && "border-blue-500 bg-blue-50"
                      )}
                    >
                      <span className="font-bold text-slate-800 text-sm group-hover:text-blue-800">
                        {option.label}
                      </span>
                      <div className={cn(
                         "w-5 h-5 rounded-md border border-slate-200 bg-white flex items-center justify-center transition-all",
                         answers[currentStep] === option.category && "bg-blue-600 border-blue-600"
                      )}>
                        {answers[currentStep] === option.category && <div className="w-1.5 h-1.5 rounded-sm bg-white" />}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        <div className="mt-8 text-center text-slate-600 text-sm font-medium">
           Pilih satu jawaban yang paling mendekati kepribadianmu.
        </div>
      </div>
    </div>
  );
}

function TestResult({ category }: { category: string }) {
  const navigate = useNavigate();

  const CATEGORY_DATA: Record<string, any> = {
    design: {
      title: 'Design & Creative',
      desc: 'Kamu memiliki mata yang tajam terhadap estetika dan detail. Kamu senang memvisualisasikan ide agar lebih mudah dipahami.',
      next: 'Re-design Landing Page Fintech'
    },
    writing: {
      title: 'Content Writing',
      desc: 'Kamu mahir mengolah kata menjadi pesan yang kuat. Kamu tahu cara bercerita yang menyentuh emosi pembaca.',
      next: 'Bikin Artikel Blog SEO'
    },
    marketing: {
      title: 'Digital Marketing',
      desc: 'Kamu adaptif dengan tren dan mengerti audience. Kamu senang mempromosikan ide secara efektif.',
      next: 'Strategi Iklan Meta Ads'
    },
    tech: {
      title: 'Tech & Development',
      desc: 'Kamu suka memecahkan masalah dengan logika. Kamu senang membangun sistem yang efisien.',
      next: 'Setup Database Sederhana'
    },
    business: {
      title: 'Business & Admin',
      desc: 'Kamu terorganisir dan berorientasi target. Kamu senang mengelola proses agar mencapai hasil maksimal.',
      next: 'Laporan Analisis Market'
    }
  };

  const data = CATEGORY_DATA[category];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white grid-bg" style={{ backgroundImage: 'none' }}>
      <div className="grid-bg absolute inset-0 opacity-10 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl text-center relative z-10"
      >
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-2xl shadow-blue-500/40">
          <Target className="w-10 h-10" />
        </div>
        <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-4 block">Recommendation Result</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Bidang {data.title}!</h2>
        <p className="text-slate-400 text-lg mb-12 leading-relaxed">
          {data.desc}
        </p>

        <div className="card bg-white/5 border-white/10 p-8 flex flex-col items-center gap-6">
          <div className="space-y-1">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Next Mission:</p>
            <p className="text-xl font-bold text-white">{data.next}</p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-primary bg-blue-600 hover:bg-blue-500 w-full md:w-auto px-10 py-4 flex items-center justify-center gap-2 group"
          >
            Masuk ke Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="mt-12 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
        >
          Coba Tes Lagi
        </button>
      </motion.div>
    </div>
  );
}
