import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, Users, CheckCircle2, Rocket, Heart } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MISSION_POINTS = [
  "Menyediakan project simulasi dari berbagai bidang",
  "Melatih proses kerja dan problem solving",
  "Memberikan pengalaman praktik nyata",
  "Membantu membangun portfolio",
  "Meningkatkan kesiapan kerja"
];

const TEAM_MEMBERS = [
  "Anita Emielia Putri",
  "Davina Anshar Azhari",
  "Melisa Julianti",
  "Muhammad Fauzy Aminullah",
  "Rio Ferdinand"
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col grid-bg">
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          {/* Hero Section - Explanation */}
          <section className="mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-widest mb-2">
                <Heart className="w-3 h-3 fill-blue-700" />
                Mengenal Lebih Dekat
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 tracking-tight">
                Apa itu PortoSkill?
              </h1>
              <p className="text-slate-800 text-lg leading-relaxed font-medium">
                PortoSkill adalah platform simulasi project yang dibuat untuk membantu kamu mengasah skill dan mendapatkan pengalaman kerja nyata. Di platform ini, kamu bisa belajar melalui simulasi project berbasis brief client, jadi bukan cuma teori tapi langsung praktik seperti di dunia kerja.
              </p>
              <p className="text-slate-700 text-lg leading-relaxed">
                Mulai dari menganalisis masalah sampai menghasilkan output yang bisa dijadikan portfolio profesional. Tujuan utama PortoSkill adalah membantu kamu mengembangkan skill melalui pengalaman langsung, serta meningkatkan kesiapan untuk masuk ke dunia kerja secara profesional.
              </p>
            </motion.div>
          </section>

          {/* Visi & Misi Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card p-10 bg-white shadow-xl shadow-slate-200/50 border-slate-100 flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Visi Kami</h2>
              <p className="text-slate-800 leading-relaxed text-lg font-medium">
                PortoSkill bertujuan menjadi platform simulasi project yang membantu individu mengasah skill melalui pengalaman praktik nyata, sehingga dapat meningkatkan kesiapan kerja secara profesional.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card p-10 bg-blue-50 text-blue-900 border-none flex flex-col h-full shadow-xl shadow-blue-100/50"
            >
              <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-400/20">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold mb-6 text-blue-900">Misi Kami</h2>
              <ul className="space-y-4">
                {MISSION_POINTS.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-blue-800 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </section>

          {/* Tim Pengembang Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Tim Pengembang</h2>
              <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
              <p className="text-slate-700 mt-6 max-w-xl mx-auto font-medium">
                Dibalik PortoSkill adalah tim yang berdedikasi untuk menciptakan jembatan antara pendidikan dan industri.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="card p-8 bg-white border-slate-100 hover:border-blue-500 transition-all duration-300 group text-center"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-50 transition-colors">
                    <Users className="w-8 h-8 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{member}</h3>
                  <p className="text-sm text-blue-600 font-medium mt-1">Developer Team</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CTA Footer Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card p-12 bg-blue-50 text-blue-900 text-center border-blue-100 relative overflow-hidden shadow-xl shadow-blue-500/5"
          >
            <div className="absolute top-0 right-0 opacity-5 -rotate-12 translate-x-1/4 -translate-y-1/4 text-blue-600">
              <Rocket className="w-64 h-64" />
            </div>
            <h3 className="text-3xl font-bold mb-4 relative z-10 text-blue-900">Siap Mengasah Skill-mu?</h3>
            <p className="text-blue-800 mb-8 relative z-10 max-w-2xl mx-auto font-medium">
              Jangan hanya belajar teori. Bergabunglah dengan ribuan talenta lainnya dan bangun portofolio impianmu bersama PortoSkill.
            </p>
            <button 
              onClick={() => window.location.href = '/explore'} 
              className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 relative z-10 inline-flex items-center gap-2 group"
            >
              Mulai Project Pertama
              <Rocket className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
