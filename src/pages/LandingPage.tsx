import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CheckCircle2,
  ArrowRight,
  Target,
  Rocket,
  Briefcase,
  Users,
  Code,
  Palette,
  TrendingUp,
  Globe,
  PenTool,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ALL_SKILLS, CATEGORIES } from '../constants/skills';

export default function LandingPage() {
  return (
    <div className="bg-slate-50 min-h-screen grid-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-[1024px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
                Career Launchpad
              </span>
              <h1 className="font-display text-5xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
                Bingung mau mulai karier dari mana?
              </h1>
              <p className="text-slate-700 text-lg leading-relaxed max-w-md font-medium">
                Temukan skill yang cocok, latihan lewat project nyata, dan bangun portfolio kerja dalam satu platform terintegrasi.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/test"
                className="btn-primary flex items-center gap-2 group"
              >
                <span>Coba Tes Skill</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/explore"
                className="btn-secondary"
              >
                Lihat Semua Skill
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-4">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">15k+</span>
                <span className="text-[10px] text-slate-700 uppercase font-black tracking-widest leading-none">Project Selesai</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">4.9/5</span>
                <span className="text-[10px] text-slate-700 uppercase font-black tracking-widest leading-none">Rating Alumni</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">20+</span>
                <span className="text-[10px] text-slate-700 uppercase font-black tracking-widest leading-none">Skill Pilihan</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex items-center"
          >
            <div className="card w-full p-1 bg-slate-100">
              <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
                <div className="h-8 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-slate-800">Skill Test Preview</h3>
                    <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded">4/10 Questions</span>
                  </div>
                  <div className="space-y-4">
                    <div className="p-3 border border-blue-100 bg-blue-50/50 rounded-lg">
                      <p className="text-xs font-medium text-slate-800">Kamu lebih nyaman kerja dalam kondisi:</p>
                    </div>
                    <div className="grid gap-2">
                      <div className="p-3 border border-slate-200 rounded-lg text-xs hover:border-blue-500 transition-all cursor-pointer">Ada kebebasan bereksperimen</div>
                      <div className="p-3 border border-blue-500 bg-blue-50/50 rounded-lg text-xs font-semibold text-blue-700">Ada target hasil yang jelas</div>
                      <div className="p-3 border border-slate-200 rounded-lg text-xs hover:border-blue-500 transition-all cursor-pointer">Semua terstruktur dengan jelas</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Horizontal */}
      <section className="py-12 border-t border-slate-200 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-4 shrink-0">Explore Skill:</span>
            {ALL_SKILLS.slice(0, 12).map((skill) => (
              <CategoryPill key={skill.id} title={skill.name} link={`/program/${skill.category}`} />
            ))}
            <Link to="/explore" className="text-blue-600 font-bold text-xs uppercase tracking-widest shrink-0 ml-4 flex items-center gap-1">
              Lihat Semua <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Skill Test Promotion */}
      <section className="py-24 px-6 bg-white border-y border-slate-200">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card max-w-4xl mx-auto p-12 lg:p-16 text-center shadow-md bg-slate-50/50"
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-6">
                Temukan Career Fit Kamu dalam 3 Menit
              </h2>
              <p className="text-slate-600 text-lg mb-10 max-w-xl mx-auto">
                Cukup jawab beberapa pertanyaan singkat, dan kami akan merekomendasikan bidang yang paling cocok dengan kepribadian dan minatmu.
              </p>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <Link
                  to="/test"
                  className="btn-primary px-10 py-5 rounded-xl font-bold flex items-center gap-2"
                >
                  Mulai Tes Gratis Sekarang <ArrowRight className="w-5 h-5" />
                </Link>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Hasil Instan
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Cara Kerja PortoSkill
            </h2>
            <p className="text-slate-700 max-w-2xl mx-auto text-lg font-medium">
              Alur belajar yang didesain agar kamu siap kerja tanpa rasa bingung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-slate-100 -z-10" />

            <StepCard
              number="01"
              icon={<Target className="text-brand-primary" />}
              title="Tes Skill"
              desc="Kenali potensi dirimu lewat tes minat dan bakat singkat."
            />
            <StepCard
              number="02"
              icon={<Rocket className="text-brand-primary" />}
              title="Dapat Rekomendasi"
              desc="Dapatkan panduan belajar yang sesuai dengan hasil tesmu."
            />
            <StepCard
              number="03"
              icon={<Briefcase className="text-brand-primary" />}
              title="Latihan Project"
              desc="Kerjakan project simulasi yang mirip tugas di dunia kerja nyata."
            />
            <StepCard
              number="04"
              icon={<Users className="text-brand-primary" />}
              title="Siap Kerja"
              desc="Gunakan hasil project untuk portofolio dan lamar kerja impianmu."
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="explore" className="py-24 px-6 bg-brand-secondary text-white">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
                Pilih Bidang yang Kamu Minati
              </h2>
              <p className="text-slate-400 max-w-xl">
                Eksplorasi berbagai kategori skill digital yang paling banyak dicari oleh perusahaan saat ini.
              </p>
            </div>
            <Link to="/explore" className="text-brand-accent hover:underline flex items-center gap-2 font-semibold">
              Lihat semua bidang <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <CategoryCard
              icon={<Palette className="w-8 h-8" />}
              title="Design & Creative"
              color="bg-purple-500"
              link="/program/design"
            />
            <CategoryCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Digital Marketing"
              color="bg-red-500"
              link="/program/marketing"
            />
            <CategoryCard
              icon={<PenTool className="w-8 h-8" />}
              title="Content Writing"
              color="bg-orange-500"
              link="/program/writing"
            />
            <CategoryCard
              icon={<Briefcase className="w-8 h-8" />}
              title="Business & Admin"
              color="bg-blue-500"
              link="/program/business"
            />
            <CategoryCard
              icon={<Code className="w-8 h-8" />}
              title="Tech & Development"
              color="bg-green-500"
              link="/program/tech"
            />
          </div>
        </div>
      </section>

      {/* Comparison Section (Problem vs Solution) */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary mb-10 leading-tight">
                Kenapa PortoSkill itu <br />Penting Banget Buat Kamu?
              </h2>
              <div className="space-y-8">
                <ProblemItem
                  problem="Belum punya pengalaman kerja nyata."
                  solution="Latihan lewat project simulasi yang 99% mirip dunia kerja."
                />
                <ProblemItem
                  problem="Portfolio masih kosong dan kurang meyakinkan."
                  solution="Bangun portfolio profesional dari hasil kerjamu sendiri."
                />
                <ProblemItem
                  problem="Kurang percaya diri saat mau melamar kerja."
                  solution="Dapatkan bekal teknis dan sertifikat yang bikin HR percaya."
                />
              </div>
            </motion.div>

            <div className="relative flex justify-center">
               <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-primary p-12 rounded-[2rem] text-white shadow-2xl relative z-10 w-full max-w-md overflow-hidden"
               >
                 <div className="absolute top-0 right-0 p-8 opacity-20">
                   <Target className="w-32 h-32" />
                 </div>
                 <h3 className="text-2xl font-bold mb-6 relative z-10">Hasil Nyata untuk Karier Kamu</h3>
                 <ul className="space-y-6 relative z-10">
                   <li className="flex items-start gap-3">
                     <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0" />
                     <span>Simulasi project nyata di berbagai bidang</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0" />
                      <span>Pendampingan mentor & feedback profesional</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0" />
                      <span>Sertifikat kelayakan kerja</span>
                    </li>
                 </ul>
               </motion.div>
               {/* Decorative dots */}
               <div className="absolute -bottom-6 -right-6 grid grid-cols-5 gap-2 opacity-20">
                 {[...Array(25)].map((_, i) => (
                   <div key={i} className="w-2 h-2 rounded-full bg-brand-primary" />
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Examples Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary mb-6">
              Contoh Project yang Bakal Kamu Kerjain
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
               Ga cuma teori, di sini kamu langsung dikasih "misi" nyata dari client fiktif tapi tantangannya nyata.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectTeaser
              image="https://picsum.photos/seed/content/400/250"
              category="Content Writing"
              title="Bikin Caption Social Media Brand Skincare"
              desc="Tantangannya: Bikin caption yang bikin orang langsung pengen checkout produk baru."
            />
            <ProjectTeaser
              image="https://picsum.photos/seed/design/400/250"
              category="Visual Design"
              title="Re-design Landing Page Fintech App"
              desc="Tantangannya: Ubah tampilan yang kaku jadi modern dan terpercaya bagi user baru."
            />
            <ProjectTeaser
              image="https://picsum.photos/seed/marketing/400/250"
              category="Digital Marketing"
              title="Rancang Strategi Iklan Meta untuk Cafe Lokal"
              desc="Tantangannya: Gimana budget 1 juta bisa dapet minimal 100 pengunjung baru seminggu."
            />
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-6 border-y border-slate-100">
        <div className="container mx-auto">
           <div className="flex flex-wrap justify-center gap-12 lg:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="flex items-center flex-col">
               <span className="text-4xl font-bold text-brand-secondary">10k+</span>
               <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Alumni</span>
             </div>
             <div className="flex items-center flex-col">
               <span className="text-4xl font-bold text-brand-secondary">500+</span>
               <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Simulasi Project</span>
             </div>
             <div className="flex items-center flex-col">
               <span className="text-4xl font-bold text-brand-secondary">150+</span>
               <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Partner HRD</span>
             </div>
             <div className="flex items-center flex-col">
               <span className="text-4xl font-bold text-brand-secondary">92%</span>
               <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Lulusan Kerja</span>
             </div>
           </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary mb-6">
              Pilih Paket Sesuai Kebutuhanmu
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Mulailah dari gratis untuk mengeksplorasi potensi dirimu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-xl flex flex-col"
            >
              <div className="mb-8">
                <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Paket Dasar</span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-brand-secondary">Gratis</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Akses Skill Test Dasar</span>
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Rekomendasi Bidang Dasar</span>
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span>Trial 2 Project Simulasi</span>
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-slate-200" />
                  <span>Sertifikat Eksklusif</span>
                </li>
              </ul>
              <Link to="/test" className="w-full bg-slate-100 text-slate-800 py-4 rounded-xl font-bold text-center hover:bg-slate-200 transition-colors">
                Mulai Gratis
              </Link>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-brand-secondary p-10 rounded-[2rem] text-white shadow-2xl flex flex-col relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-brand-primary px-6 py-2 rounded-bl-2xl font-bold text-xs uppercase tracking-widest">Populer</div>
              <div className="mb-8">
                <span className="bg-white/10 text-brand-accent px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Full Access</span>
                <div className="mt-4 flex items-baseline gap-1 focus:ring-0">
                  <span className="text-lg font-bold">Rp</span>
                  <span className="text-4xl font-bold">49rb</span>
                  <span className="text-slate-400 text-sm">/bulan</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>Semua Fitur di Paket Gratis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>Akses Ribuan Project Eksklusif</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>Sertifikat untuk setiap project</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>Akses Mentoring & Discussion Group</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>Eksklusif Portfolio Template</span>
                </li>
              </ul>
              <Link to="/premium" className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-center hover:bg-brand-accent transition-colors shadow-lg shadow-brand-primary/40">
                Pilih Premium
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-brand-secondary/20 to-transparent pointer-events-none" />
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-8">
              Mulai Bangun Kariermu <br />Dari Sekarang.
            </h2>
            <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
              Sudah ratusan orang membuktikan kalau porto skill yang kuat adalah kunci dapat kerja. Kamu kapan?
            </p>
            <Link
              to="/test"
              className="bg-white text-brand-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-brand-secondary hover:text-white transition-all shadow-2xl inline-flex items-center gap-3 group"
            >
              Mulai Perjalanan Saya
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

interface CategoryPillProps {
  key?: React.Key;
  title: string;
  link: string;
}

function CategoryPill({ title, link }: CategoryPillProps) {
  return (
    <Link to={link} className="pill hover:bg-slate-100 transition-colors text-slate-700 cursor-pointer">
      {title}
    </Link>
  );
}

interface StepCardProps {
  number: string;
  icon: ReactNode;
  title: string;
  desc: string;
}

function StepCard({ number, icon, title, desc }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card p-8 hover:shadow-md transition-all relative group"
    >
      <div className="text-4xl font-black text-slate-100 absolute right-6 top-6 group-hover:text-blue-50 transition-colors">
        {number}
      </div>
      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 relative">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-700 text-sm leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}

interface CategoryCardProps {
  icon: ReactNode;
  title: string;
  color: string;
  link: string;
}

function CategoryCard({ icon, title, color, link }: CategoryCardProps) {
  return (
    <Link to={link}>
      <motion.div
        whileHover={{ y: -5 }}
        className="card p-8 text-center flex flex-col items-center bg-white/5 border-white/10 hover:bg-white/10 transition-all border-none"
      >
        <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg", color)}>
          {icon}
        </div>
        <h3 className="font-bold text-sm tracking-tight text-white">{title}</h3>
      </motion.div>
    </Link>
  );
}

interface ProblemItemProps {
  problem: string;
  solution: string;
}

function ProblemItem({ problem, solution }: ProblemItemProps) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 w-6 h-6 rounded-full bg-red-50 flex items-center justify-center shrink-0">
        <X className="w-3.5 h-3.5 text-red-500" />
      </div>
      <div className="space-y-1">
        <p className="text-slate-400 line-through text-sm">{problem}</p>
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-brand-accent" />
          <span>{solution}</span>
        </div>
      </div>
    </div>
  );
}

interface ProjectTeaserProps {
  image: string;
  category: string;
  title: string;
  desc: string;
}

function ProjectTeaser({ image, category, title, desc }: ProjectTeaserProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card overflow-hidden group border-slate-100"
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest leading-none">
            {category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h4 className="font-bold text-slate-900 mb-2 leading-tight">{title}</h4>
        <p className="text-slate-700 text-xs leading-relaxed font-medium italic">{desc}</p>
      </div>
    </motion.div>
  );
}
