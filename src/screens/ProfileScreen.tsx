import { motion } from 'motion/react';
import { UserProfile, UserGoal } from '../types';
import { Settings, Shield, CreditCard, ChevronRight, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useState } from 'react';

interface ProfileScreenProps {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
}

export default function ProfileScreen({ user, updateUser }: ProfileScreenProps) {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-8 pb-32 bg-[#0A0A0A] min-h-screen">
      <header className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#00FF88] to-[#00CC6A] border-4 border-[#0A0A0A] shadow-[0_0_20px_rgba(0,255,136,0.5)] flex items-center justify-center p-1 relative overflow-hidden">
          {user.role === 'admin' && user.ownerPhotoUrl ? (
             <img src={user.ownerPhotoUrl} alt="Owner" className="w-full h-full rounded-full object-cover" />
          ) : (
             <img
               src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
               alt="Avatar"
               className="w-full h-full rounded-full bg-[#1A1A1A]"
             />
          )}
        </div>
        <div>
          <h1 className="text-2xl font-black italic text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{user.name.toUpperCase()}</h1>
          <div className="flex gap-2 justify-center mt-2">
            <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] text-[10px] font-black uppercase rounded-full tracking-widest shadow-[0_0_10px_rgba(0,255,136,0.3)]">
              {user.subscriptionPlan}
            </span>
            {user.role === 'admin' && (
              <span className="inline-block px-3 py-1 bg-red-500 text-white text-[10px] font-black uppercase rounded-full tracking-widest shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                Owner
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Profile Form */}
      <section className="bg-[#1A1A2E] rounded-[2.5rem] p-6 border border-[#00FF88]/30 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-[#00FF88] uppercase tracking-widest pl-1 drop-shadow-sm">Age</label>
            <input
              type="number"
              value={user.age}
              onChange={(e) => updateUser({ age: parseInt(e.target.value) })}
              className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl focus:border-[#00FF88] transition-colors text-sm py-3 px-4 text-white outline-none shadow-inner"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-[#00FF88] uppercase tracking-widest pl-1 drop-shadow-sm">Weight (kg)</label>
            <input
              type="number"
              value={user.weight}
              onChange={(e) => updateUser({ weight: parseInt(e.target.value) })}
              className="w-full bg-[#0A0A0A] border border-[#222] rounded-xl focus:border-[#00FF88] transition-colors text-sm py-3 px-4 text-white outline-none shadow-inner"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-[#00FF88] uppercase tracking-widest pl-1 drop-shadow-sm">Fitness Goal</label>
          <div className="grid grid-cols-1 gap-3 mt-2">
            {(['lose weight', 'build muscle', 'stay fit'] as UserGoal[]).map((goal) => (
              <button
                key={goal}
                onClick={() => updateUser({ goal })}
                className={cn(
                  "w-full p-4 rounded-2xl text-left text-sm font-bold border transition-all shadow-md",
                  user.goal === goal ? "bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] border-transparent shadow-[0_0_15px_rgba(0,255,136,0.3)]" : "bg-[#0A0A0A] text-gray-400 border-[#222] hover:border-[#00FF88]/50 hover:text-white"
                )}
              >
                {goal.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Options */}
      <div className="space-y-3">
        {user.role !== 'admin' && user.subscriptionPlan === 'Free' && (
          <button
            onClick={() => navigate('/paywall')}
            className="w-full p-4 bg-[#1A1A2E] border border-[#00FF88]/30 rounded-[2rem] flex items-center justify-between group hover:border-[#00FF88] transition-all shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-[1rem] bg-[#0A0A0A] flex items-center justify-center text-[#00FF88] shadow-inner group-hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] transition-shadow">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-white">Upgrade Subscription</p>
                <p className="text-[10px] uppercase font-bold text-gray-400 mt-0.5">Unlock Pro Features</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-[#00FF88] transition-colors" />
          </button>
        )}

        <button 
          onClick={() => navigate('/settings')}
          className="w-full p-4 bg-[#1A1A2E] border border-[#222] rounded-[2rem] flex items-center justify-between group hover:border-[#00FF88]/50 transition-all shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-[1rem] bg-[#0A0A0A] flex items-center justify-center text-gray-400 shadow-inner group-hover:text-[#00FF88] transition-colors">
              <Settings className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-bold text-white">App Settings</p>
              <p className="text-[10px] uppercase font-bold text-gray-400 mt-0.5">Preferences & About</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-[#00FF88] transition-colors" />
        </button>
      </div>

      <button 
        onClick={() => {
          localStorage.removeItem('fitai_user');
          window.location.href = "/";
        }}
        className="w-full p-5 flex items-center justify-center gap-2 font-black uppercase text-red-500 bg-[#1A1A2E] border border-red-500/30 rounded-[2rem] hover:bg-red-500 hover:text-white transition-all shadow-[0_5px_15px_rgba(0,0,0,0.3)] tracking-widest"
      >
        <LogOut className="w-5 h-5" />
        LOG OUT
      </button>
    </div>
  );
}
