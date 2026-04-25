import { motion, AnimatePresence } from 'motion/react';
import { Play, CheckCircle2, Lock, ChevronRight, LockIcon, WifiOff, Calendar, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { WEEKLY_PLAN } from '../constants';
import { UserProfile, WorkoutDay } from '../types';
import { useState } from 'react';

interface WorkoutPlanScreenProps {
  user: UserProfile;
  isOffline?: boolean;
}

export default function WorkoutPlanScreen({ user, isOffline }: WorkoutPlanScreenProps) {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState<WorkoutDay | null>(null);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="p-6 space-y-6 pb-24 bg-[#0A0A0A] min-h-screen">
      <header className="pt-8 flex flex-col gap-1">
        <h1 className="text-3xl font-black italic tracking-tighter text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">7-DAY <span className="text-[#00FF88] drop-shadow-[0_0_8px_rgba(0,255,136,0.6)]">SPLIT</span></h1>
        <p className="text-[#00FF88] font-black uppercase tracking-widest text-[10px] drop-shadow-sm">
          {user.subscriptionPlan === 'Free' ? 'Basic Protocol' : 'Pro Protocol Active'}
        </p>
      </header>

      {isOffline && user.subscriptionPlan === 'Free' && (
        <div className="bg-[#1A1A2E] p-4 rounded-2xl flex items-start gap-4 border border-red-500/30 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
          <WifiOff className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-[10px] text-gray-400 uppercase font-bold leading-relaxed">
            You are currently offline. Viewing basic text instructions. 3D animations are disabled.
          </p>
        </div>
      )}

      {/* Week Progress */}
      <div className="flex justify-between items-center bg-[#1A1A2E] p-4 rounded-3xl border border-[#00FF88]/30 shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
        {WEEKLY_PLAN.map((day, i) => (
          <div key={day.id} className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-black text-gray-400">{day.id[0].toUpperCase()}</span>
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all",
              i === 0 ? "bg-gradient-to-br from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] shadow-[0_0_15px_rgba(0,255,136,0.5)] scale-110" : "bg-[#0A0A0A] text-gray-500 shadow-inner"
            )}>
              {i === 0 && <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {WEEKLY_PLAN.map((day, idx) => {
          return (
            <motion.div
              key={day.id}
              layout
              className={cn(
                "rounded-[2rem] border transition-all duration-300 overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.3)]",
                day.day === today ? "border-[#00FF88] bg-[#1A1A2E] shadow-[0_0_20px_rgba(0,255,136,0.15)]" : "border-[#222] bg-[#1A1A2E]/80",
                selectedDay?.id === day.id && "ring-2 ring-[#00FF88] border-transparent shadow-[0_0_25px_rgba(0,255,136,0.25)]"
              )}
            >
              <button
                onClick={() => setSelectedDay(selectedDay?.id === day.id ? null : day)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm",
                    day.day === today ? "bg-gradient-to-br from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] shadow-[0_0_10px_rgba(0,255,136,0.4)]" : "bg-[#0A0A0A] text-gray-400 shadow-inner"
                  )}>
                    {day.day.substring(0, 3).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-lg text-white drop-shadow-sm">{day.title}</p>
                    <p className="text-[10px] text-[#00FF88] font-black uppercase tracking-widest mt-1">
                      {day.isRestDay ? 'Rest & Recover' : `${day.exercises.length} Exercises`}
                    </p>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "w-5 h-5 text-gray-500 transition-transform", 
                  selectedDay?.id === day.id && "rotate-90 text-[#00FF88]"
                )} />
              </button>

              <AnimatePresence>
                {selectedDay?.id === day.id && day.exercises.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-[#0A0A0A] border-t border-[#00FF88]/20"
                  >
                    <div className="p-4 space-y-3">
                      {day.exercises.map((ex) => (
                        <button
                          key={ex.id}
                          onClick={() => navigate(`/exercise/${ex.id}`)}
                          className="w-full flex items-center justify-between p-4 rounded-2xl bg-[#1A1A2E] hover:bg-[#1A1A2E]/80 transition-all border border-[#222] hover:border-[#00FF88]/50 group shadow-md"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#0A0A0A] flex items-center justify-center border border-[#333] group-hover:border-[#00FF88] group-hover:shadow-[0_0_10px_rgba(0,255,136,0.3)] transition-all">
                              <Play className="w-4 h-4 text-gray-600 group-hover:text-[#00FF88] ml-1" />
                            </div>
                            <div className="text-left">
                              <p className="font-bold text-sm text-gray-300 group-hover:text-white transition-colors">{ex.name}</p>
                              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">{ex.sets} SETS × {ex.reps} REPS</p>
                            </div>
                          </div>
                          <Info className="w-5 h-5 text-gray-600 group-hover:text-[#00FF88] transition-colors" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      
      {user.role !== 'admin' && user.subscriptionPlan === 'Free' && (
        <div 
          onClick={() => window.dispatchEvent(new Event('show-paywall'))}
          className="p-5 rounded-3xl bg-[#1A1A2E] border border-[#00FF88]/30 flex items-center gap-4 cursor-pointer hover:border-[#00FF88] hover:shadow-[0_0_20px_rgba(0,255,136,0.2)] transition-all mt-4"
        >
          <div className="p-3 bg-[#0A0A0A] rounded-[1rem] text-[#00FF88] shadow-inner">
            <Calendar className="w-6 h-6 drop-shadow-[0_0_5px_rgba(0,255,136,0.5)]" />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-black text-[#00FF88] uppercase tracking-widest mb-1">Premium Benefit</p>
            <p className="text-xs text-gray-400 font-medium">Unlock personalized AI-generated plans tailored to your body type.</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </div>
      )}
    </div>
  );
}
