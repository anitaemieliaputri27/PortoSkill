import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { User, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { auth, db } from '../services/firebase';
import { DEVELOPER_TEAM } from '../constants/team';

export default function TeamLoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    nim: ''
  });
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const dev = DEVELOPER_TEAM.find(d => 
      d.name.toLowerCase() === formData.name.toLowerCase() && 
      d.nim === formData.nim
    );

    if (!dev) {
      setError('Nama atau NIM tidak terdaftar dalam tim pengembang.');
      setLoading(false);
      return;
    }

    try {
      // Use synthetic email for devs: dev_[nim]@portoskill.com
      const devEmail = `dev_${dev.nim}@portoskill.com`;
      const devPassword = dev.nim; // NIM as password

      let userCredential;
      try {
        // Step 1: Try to sign in first
        userCredential = await signInWithEmailAndPassword(auth, devEmail, devPassword);
      } catch (err: any) {
        // Step 2: If user doesn't exist, try to create it
        if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
          try {
            userCredential = await createUserWithEmailAndPassword(auth, devEmail, devPassword);
            await updateProfile(userCredential.user, {
              displayName: dev.name
            });
          } catch (createErr: any) {
            // Handle if email unexpectedly already exists or other creation errors
            if (createErr.code === 'auth/email-already-in-use') {
              // This shouldn't happen if we tried sign in first, but for robustness:
              userCredential = await signInWithEmailAndPassword(auth, devEmail, devPassword);
            } else {
              throw createErr;
            }
          }
        } else {
          throw err;
        }
      }

      // Ensure Firestore doc has the correct role
      const userDocRef = doc(db, 'users', userCredential.user.uid);
      await setDoc(userDocRef, {
        userId: userCredential.user.uid,
        displayName: dev.name,
        email: devEmail,
        role: 'dev',
        nim: dev.nim,
        createdAt: serverTimestamp(),
      }, { merge: true });

      navigate('/dashboard');
    } catch (err: any) {
      let friendlyMessage = 'Terjadi kesalahan sistem: ' + err.message;
      
      if (err.code === 'auth/operation-not-allowed' || err.message.includes('operation-not-allowed')) {
        friendlyMessage = 'Fitur "Email/Password" belum diaktifkan di Firebase Console. \n\nCara memperbaiki: \n1. Buka Firebase Console > Authentication \n2. Tab Sign-in Method \n3. Pilih Email/Password dan klik ENABLE \n4. Klik Save dan coba login lagi.';
      } else if (err.message.includes('configuration-not-found')) {
        friendlyMessage = 'Metode login Email/Password belum diaktifkan di Firebase Console. Mohon hubungi Administrator.';
      } else if (err.code === 'auth/network-request-failed') {
        friendlyMessage = 'Koneksi internet bermasalah. Coba lagi dalam beberapa saat.';
      }
      setError(friendlyMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 grid-bg">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block mb-8">
            <span className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Porto<span className="text-blue-600">Skill</span>
            </span>
          </Link>
          <div className="inline-block px-3 py-1 bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
            Developer Access Only
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Team Developer Login
          </h2>
          <p className="text-slate-500 mt-2">
            Gunakan Nama Lengkap dan NIM kamu untuk masuk.
          </p>
        </div>

        <div className="card p-8 bg-white border-slate-200 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-600" />
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-start gap-3 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="text"
                  placeholder="Nama sesuai data tim"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all outline-none text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400">NIM (Password)</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="text"
                  placeholder="Contoh: 2092XXXX"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 transition-all outline-none text-sm"
                  value={formData.nim}
                  onChange={(e) => setFormData({...formData, nim: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-[0.98]"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <>
                  Verifikasi & Masuk
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8">
          <Link to="/login" className="text-slate-400 text-sm font-medium hover:text-slate-900 transition-colors">
            Kembali ke login pengguna
          </Link>
        </p>
      </div>
    </div>
  );
}
