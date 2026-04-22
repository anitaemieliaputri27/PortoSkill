import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Zap, Target, Star, ShieldCheck, Rocket, Users, Award } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { cn } from '../lib/utils';
import { useAuth } from '../services/AuthContext';

const PLANS = [
  {
    id: 'free',
    name: 'PortoSkill Basic (Gratis)',
    price: '0',
    description: 'Akses terbatas untuk kamu yang ingin memulai eksplorasi karir dan tes minat bakat.',
    features: [
      'Akses Skill Test Dasar',
      'Rekomendasi 2 Bidang Teratas',
      'Akses 3 Project Simulasi Gratis',
      'Gabung Komunitas Publik',
      'Lihat Roadmap Karir Dasar'
    ],
    buttonText: 'Mulai Gratis Sekarang',
    highlight: false,
    color: 'bg-white text-slate-900 border-slate-200'
  },
  {
    id: 'premium',
    name: 'PortoSkill Pro (Premium)',
    price: '49.000',
    duration: '/bulan',
    description: 'Investasi terbaik untuk membangun portofolio profesional dan siap dilirik oleh rekruter industri.',
    features: [
      'Semua fitur Paket Basic',
      'Akses Tanpa Batas 1000+ Project',
      'Sertifikat Kelayakan Kerja Digital',
      'Mentor Feedback di Setiap Project',
      'Template Resume & Portfolio Pro',
      'Download Resource Asset Eksklusif',
      'Akses Prioritas Lowongan Kerja',
      'Prioritas CS & Konsultasi Karier'
    ],
    buttonText: 'Jadilah Profesional (Premium)',
    highlight: true,
    color: 'bg-slate-900 text-white border-transparent'
  }
];

const BENEFITS = [
  {
    title: 'Standar Industri',
    desc: 'Semua project dirancang oleh praktisi ahli agar sesuai dengan kebutuhan dunia kerja nyata.',
    icon: Rocket
  },
  {
    title: 'Bimbingan Mentor',
    desc: 'Bukan sekadar belajar sendiri, project kamu akan ditinjau untuk memastikan kualitas portfolio.',
    icon: Users
  },
  {
    title: 'Sertifikat Resmi',
    desc: 'Dapatkan kredibilitas tambahan dengan sertifikat di setiap penyelesaian project simulasi.',
    icon: Award
  },
  {
    title: 'Keamanan Transaksi',
    desc: 'Sistem pembayaran aman dan terverifikasi untuk kenyamanan masa depan belajarmu.',
    icon: ShieldCheck
  }
];

export default function PricingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSelectPlan = (planId: string) => {
    if (planId === 'free') {
      navigate('/test');
      return;
    }

    if (!user) {
      // Wajib login sebelum bayar
      navigate('/login?redirect=pricing');
    } else {
      navigate(`/payment?plan=${planId}`);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col grid-bg">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-widest mb-4">
                Investasi untuk Karirmu
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
                Pilih Partner Belajarmu
              </h1>
              <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed mt-4">
                Mulai bangun portofolio profesionalmu hari ini. Pilih paket yang paling sesuai dengan ambisimu.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-32">
            {PLANS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "card p-10 flex flex-col h-full relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1",
                  plan.highlight ? "shadow-xl shadow-blue-600/20 border-blue-600/30 ring-2 ring-blue-600/10" : "shadow-sm border-slate-100",
                  plan.id === 'premium' ? "bg-blue-50 text-blue-900" : "bg-white text-slate-900"
                )}
              >
                {plan.highlight && (
                  <div className="absolute top-0 right-0 bg-blue-600 px-6 py-2 rounded-bl-2xl font-bold text-xs uppercase tracking-widest text-white shadow-lg">
                    Populer
                  </div>
                )}

                <div className="mb-10">
                  <h3 className={cn(
                    "text-xl font-bold mb-4 flex items-center gap-2",
                    plan.id === 'premium' ? "text-blue-800" : "text-slate-900"
                  )}>
                    {plan.id === 'free' ? <Target className="w-5 h-5 text-blue-500" /> : <Star className="w-5 h-5 text-blue-600 fill-blue-600" />}
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span className={cn("text-sm font-bold opacity-60", plan.id === 'premium' ? "text-blue-700" : "text-slate-400")}>Rp</span>
                    <span className={cn("text-5xl font-display font-bold tracking-tight", plan.id === 'premium' ? "text-blue-900" : "text-slate-900")}>
                      {plan.price}
                    </span>
                    {plan.duration && <span className={cn("font-medium text-lg", plan.id === 'premium' ? "text-blue-700/60" : "text-slate-400")}>{plan.duration}</span>}
                  </div>
                  <p className={cn("mt-4 text-sm leading-relaxed", plan.id === 'premium' ? "text-blue-800/80" : "text-slate-700 font-medium")}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-12 flex-grow">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <CheckCircle2 className={cn("w-5 h-5 shrink-0 mt-0.5", plan.id === 'premium' ? "text-blue-600" : "text-blue-500")} />
                      <span className={cn("text-sm font-medium", plan.id === 'premium' ? "text-blue-900/90" : "text-slate-800")}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={cn(
                    "w-full py-4 rounded-xl font-bold text-center transition-all flex items-center justify-center gap-2 group",
                    plan.id === 'premium' 
                      ? "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/30" 
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  )}
                >
                  {plan.buttonText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="card p-6 bg-white flex flex-col items-center text-center group hover:border-blue-500 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-lg shadow-blue-500/10">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{benefit.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 card p-10 bg-blue-600 text-white border-none relative overflow-hidden text-center md:text-left">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Zap className="w-48 h-48" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div>
                <h3 className="text-2xl font-bold mb-2">Punya Pertanyaan tentang Pembayaran?</h3>
                <p className="text-white/80">Tim kami siap membantu kamu 24/7 untuk memastikan perjalanan belajarmu lancar.</p>
              </div>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors whitespace-nowrap">
                Hubungi Support
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
