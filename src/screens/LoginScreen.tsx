import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, ShieldAlert, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../types';
import { INITIAL_USER } from '../constants';
import toast from 'react-hot-toast';

interface LoginScreenProps {
  setUser: (user: UserProfile) => void;
}

export default function LoginScreen({ setUser }: LoginScreenProps) {
  const navigate = useNavigate();
  const [loginMode, setLoginMode] = useState<'user' | 'owner'>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'hafizwahab123best@gmail.com') {
      toast.error('Please use Owner Login below');
      return;
    }
    const normalUser: UserProfile = {
      ...INITIAL_USER,
      email,
      role: 'user',
      name: email.split('@')[0],
      aiCredits: 500, // users start with 500 credits per day
      lastCreditReset: Date.now(),
    };
    setUser(normalUser);
    navigate('/');
  };

  const handleOwnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'hafizwahab123best@gmail.com' && password === '41441@HusnuL') {
      const adminUser: UserProfile = {
        ...INITIAL_USER,
        email,
        role: 'admin',
        name: 'Abdul Wahab',
        subscriptionPlan: 'Unlimited',
        aiCredits: 99999, // infinite for admin
        lastCreditReset: Date.now(),
      };
      setUser(adminUser);
      navigate('/admin');
    } else {
      toast.error('Access Denied', { style: { background: '#ef4444', color: '#fff' }});
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center p-6 bg-[#0A0A0A]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm mx-auto flex flex-col gap-4"
      >
        <AnimatePresence mode="wait">
          {loginMode === 'user' ? (
            <motion.div
              key="user"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-8 bg-[#1A1A2E] border border-[#00FF88] shadow-[0_0_20px_rgba(0,255,136,0.2)] rounded-[2rem]"
            >
              <div className="flex flex-col items-center mb-10">
                <div className="w-16 h-16 bg-gradient-to-br from-[#00FF88] to-[#00CC6A] rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,255,136,0.4)]">
                  <Dumbbell className="w-8 h-8 text-[#0A0A0A]" />
                </div>
                <h1 className="text-4xl font-black italic tracking-tighter text-white">FIT<span className="text-[#00FF88]">AI</span></h1>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-1">Smart Gym Coach</p>
              </div>

              <form onSubmit={handleUserLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl px-4 py-3 text-white focus:border-[#00FF88] outline-none transition-colors shadow-inner"
                    placeholder="you@email.com"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl px-4 py-3 text-white focus:border-[#00FF88] outline-none transition-colors shadow-inner"
                    placeholder="••••••••"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] shadow-[0_0_15px_rgba(0,255,136,0.3)] transition-all mt-6"
                >
                  Login as User
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="owner"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-8 bg-[#1A1A2E] border border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)] rounded-[2rem] relative"
            >
              <button onClick={() => {
                setLoginMode('user');
                setEmail('');
                setPassword('');
              }} className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex flex-col items-center mb-10 mt-8">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                  <ShieldAlert className="w-8 h-8 text-[#0A0A0A]" />
                </div>
                <h1 className="text-3xl font-black italic tracking-tighter text-white">OWNER PORTAL</h1>
                <p className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mt-1">Restricted Access</p>
              </div>

              <form onSubmit={handleOwnerLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-amber-500/70 uppercase tracking-widest pl-1">Admin Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none transition-colors shadow-inner"
                    placeholder="admin@fitai.com"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-amber-500/70 uppercase tracking-widest pl-1">Passkey</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none transition-colors shadow-inner"
                    placeholder="••••••••"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-[#0A0A0A] font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all mt-6"
                >
                  Owner Login
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {loginMode === 'user' && (
          <div className="flex justify-center mt-2">
            <button
              onClick={() => {
                setEmail('');
                setPassword('');
                setLoginMode('owner');
              }}
              className="text-[10px] text-amber-500/50 hover:text-amber-500 font-black uppercase tracking-widest transition-colors py-2 px-4 rounded-full border border-transparent hover:border-amber-500/20"
            >
              Owner Login
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
