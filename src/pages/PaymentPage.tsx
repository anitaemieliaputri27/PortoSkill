import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  CheckCircle2, 
  ArrowLeft, 
  Loader2, 
  ShieldCheck,
  SmartphoneIcon,
  Wallet
} from 'lucide-react';
import { doc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../services/AuthContext';
import { cn } from '../lib/utils';

const METHODS = [
  { id: 'transfer', name: 'Transfer Bank', icon: Building2, desc: 'BCA, Mandiri, BNI' },
  { id: 'qris', name: 'QRIS / E-Wallet', icon: Smartphone, desc: 'Gopay, OVO, Dana' },
  { id: 'card', name: 'Kartu Kredit', icon: CreditCard, desc: 'Visa, Mastercard' }
];

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('plan') || 'premium';
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  
  const [selectedMethod, setSelectedMethod] = useState(METHODS[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'checkout' | 'success'>('checkout');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login?redirect=payment');
    }
  }, [user, authLoading, navigate]);

  const handlePay = async () => {
    if (!user) return;
    
    setIsProcessing(true);
    
    // Simulate payment delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    try {
      const userDocRef = doc(db, 'users', user.uid);
      
      // Add 30 days of premium
      const endAt = new Date();
      endAt.setDate(endAt.getDate() + 30);
      
      await updateDoc(userDocRef, {
        isPremium: true,
        subscriptionPlan: planId,
        subscriptionStart: Timestamp.now(),
        subscriptionEnd: Timestamp.fromDate(endAt),
        updatedAt: Timestamp.now()
      });
      
      setStep('success');
      // In real app, trigger backend to send email here
      console.log(`Payment success email sent to ${user.email}`);
    } catch (error) {
      console.error('Payment Error:', error);
      alert('Terjadi kesalahan saat memproses pembayaran.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center grid-bg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8 mx-auto shadow-lg shadow-green-100/50">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4 tracking-tight">Pembayaran Berhasil!</h1>
          <p className="text-slate-500 mb-4 leading-relaxed">
            Selamat! Akunmu sekarang sudah menjadi <span className="font-bold text-blue-600">Premium</span>. Kamu punya akses penuh ke semua fitur PortoSkill selama 30 hari kedepan.
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-10 text-sm text-slate-500 italic">
            Konfirmasi pembayaran telah dikirim ke email kamu di <span className="font-bold text-slate-700">{user.email}</span>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98]"
          >
            Masuk ke Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-20 px-6 grid-bg">
      <div className="container mx-auto max-w-4xl">
        <header className="mb-12">
          <button 
            onClick={() => navigate('/pricing')}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-widest transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Konfirmasi Pembayaran</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Methods */}
          <div className="lg:col-span-3 space-y-8">
            <section className="card p-8 bg-white border-slate-200">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Pilih Metode Pembayaran</h2>
              <div className="space-y-4">
                {METHODS.map((method) => {
                  const Icon = method.icon;
                  const isActive = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={cn(
                        "w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left group",
                        isActive 
                          ? "border-blue-500 bg-blue-50/30" 
                          : "border-slate-100 hover:border-slate-300"
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                        isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                      )}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-grow">
                        <div className={cn("font-bold transition-colors", isActive ? "text-blue-700" : "text-slate-700")}>
                          {method.name}
                        </div>
                        <div className="text-xs text-slate-400">{method.desc}</div>
                      </div>
                      <div className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                        isActive ? "border-blue-600 bg-blue-600" : "border-slate-200"
                      )}>
                        {isActive && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="flex items-center gap-3 px-8 text-slate-400">
              <ShieldCheck className="w-5 h-5" />
              <p className="text-xs font-medium">Pembayaran kamu diamankan dengan enkripsi 256-bit SSL tingkat perbankan.</p>
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-2 space-y-6">
            <section className="card p-8 bg-white border-slate-200 shadow-xl lg:sticky lg:top-8">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Ringkasan Pesanan</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Paket</span>
                  <span className="text-slate-900 font-bold uppercase tracking-wider">{planId}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Durasi</span>
                  <span className="text-slate-900 font-bold">1 Bulan (30 Hari)</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-slate-900 font-bold">Total Bayar</span>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-400 mr-1">Rp</span>
                    <span className="text-2xl font-bold text-blue-600 tracking-tight">49.000</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50/50 rounded-xl p-4 mb-8 border border-blue-100">
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">
                  <SmartphoneIcon className="w-3 h-3" /> Info Akun
                </div>
                <div className="text-xs text-slate-600">
                  <p className="font-bold text-slate-900">{user.displayName || 'User'}</p>
                  <p>{user.email}</p>
                </div>
              </div>

              <button
                onClick={handlePay}
                disabled={isProcessing}
                className={cn(
                  "w-full py-4 rounded-xl font-bold text-center flex items-center justify-center gap-3 transition-all",
                  isProcessing 
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-600/30 active:scale-[0.98]"
                )}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    Bayar Sekarang
                    <Wallet className="w-5 h-5" />
                  </>
                )}
              </button>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
