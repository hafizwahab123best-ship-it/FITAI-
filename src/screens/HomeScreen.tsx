import { motion, AnimatePresence } from 'motion/react';
import { Target, Camera, MessageSquare, Play, Calendar as CalendarIcon, Check, Zap } from 'lucide-react';
import { UserProfile } from '../types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useState, useEffect } from 'react';

interface HomeScreenProps {
  user: UserProfile;
}

const Particles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#00FF88] rounded-full opacity-20"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -100 - 50],
            opacity: [0.2, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default function HomeScreen({ user }: HomeScreenProps) {
  const navigate = useNavigate();

  const data = [
    { name: 'Completed', value: user.weeklyGoalCompletion * 100 },
    { name: 'Remaining', value: (1 - user.weeklyGoalCompletion) * 100 },
  ];
  const COLORS = ['#00FF88', '#1A1A2E'];

  return (
    <div className="flex flex-col h-full p-6 pt-16 overflow-y-auto pb-24 relative bg-[#0A0A0A]">
      <Particles />
      <header className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex flex-col">
           <h1 className="text-3xl font-black italic tracking-tighter text-white">FIT<span className="text-[#00FF88] drop-shadow-[0_0_10px_rgba(0,255,136,0.8)]">AI</span></h1>
           <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Smart Gym Coach</p>
        </div>
        <div className="flex items-center space-x-3">
          <div 
            onClick={() => navigate('/profile')}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1A1A2E] to-[#0A0A0A] border-2 border-[#00FF88] shadow-[0_0_15px_rgba(0,255,136,0.4)] flex items-center justify-center cursor-pointer overflow-hidden relative"
          >
             {user.role === 'admin' && user.ownerPhotoUrl ? (
                <img src={user.ownerPhotoUrl} alt="Owner" className="w-full h-full object-cover" />
             ) : (
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" className="w-full h-full object-cover" />
             )}
          </div>
        </div>
      </header>

      {/* Main Grid for mobile (Stacked but varied) */}
      <div className="grid grid-cols-2 gap-4 relative z-10">
        
        {/* Goal Progress - span 2 or 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="col-span-2 bg-[#1A1A2E] p-5 flex flex-col justify-between rounded-[2rem] border border-[#00FF88]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-bold text-white">Goal Progress</h2>
              <p className="text-[10px] text-[#00FF88] uppercase font-bold tracking-widest">Weekly Completion</p>
            </div>
            <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
              Week 12
            </span>
          </div>
          
          <div className="flex items-center justify-around py-4">
            <div className="w-28 h-28 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    innerRadius={35}
                    outerRadius={50}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-white">{Math.round(user.weeklyGoalCompletion * 100)}<span className="text-xs">%</span></span>
              </div>
            </div>
            
            <div className="flex flex-col space-y-4">
              <div className="text-right">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Streak</p>
                <p className="text-lg font-black text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.5)]">{user.streak} Days</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Weight</p>
                <p className="text-lg font-black text-white">{user.weight} kg</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Today's Session */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="col-span-2 bg-[#1A1A2E] p-5 flex flex-col rounded-[2rem] border border-[#00FF88]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-white">Today's Session</h2>
            <button onClick={() => navigate('/workouts')} className="text-[10px] font-bold text-[#0A0A0A] uppercase tracking-widest bg-gradient-to-r from-[#00FF88] to-[#00CC6A] px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:scale-105 transition-transform">See Plan</button>
          </div>
          
          <div className="bg-[#0A0A0A] rounded-2xl p-4 mb-2 border-l-4 border-[#00FF88] flex items-center justify-between shadow-inner">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-[#00FF88] mb-0.5 tracking-wider">Chest Day</span>
              <h3 className="text-base font-bold text-white">Upper Power</h3>
              <p className="text-[10px] text-gray-400 uppercase font-bold mt-1 tracking-widest">4 Exercises • 45 Mins</p>
            </div>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/workouts')} 
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FF88] to-[#00CC6A] flex items-center justify-center group shadow-[0_0_20px_rgba(0,255,136,0.4)]"
            >
              <Play className="w-5 h-5 ml-1 text-[#0A0A0A] fill-current" />
            </motion.button>
          </div>
        </motion.div>

        {/* AI Chat Bento */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          onClick={() => navigate('/chat')}
          className="col-span-1 bg-gradient-to-br from-[#1A1A2E] to-[#0A0A0A] p-4 rounded-[2rem] border border-[#00FF88]/50 shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(0,255,136,0.1)] flex flex-col justify-between cursor-pointer group hover:border-[#00FF88] transition-colors"
        >
          <div>
            <div className="flex items-center space-x-1.5 mb-2">
              <div className="w-2 h-2 bg-[#00FF88] rounded-full animate-pulse shadow-[0_0_8px_#00FF88]"></div>
              <span className="text-[9px] uppercase font-black text-[#00FF88] tracking-widest drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]">FitAI Online</span>
            </div>
            <h2 className="text-sm font-bold leading-tight mb-2 text-white">Ask Coach AI</h2>
          </div>
          <div className="bg-[#0A0A0A] rounded-xl p-2 text-[10px] text-gray-400 italic mb-3 border border-[#222] shadow-inner">
            "Suggest a protein breakfast..."
          </div>
          <div className="bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] text-[10px] uppercase font-black rounded-xl py-2 text-center shadow-[0_0_10px_rgba(0,255,136,0.3)]">
             Chat Now
          </div>
        </motion.div>

        {/* Small Action Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="col-span-1 flex flex-col gap-4"
        >
           {/* Food Photo Analysis */}
           <div 
             onClick={() => navigate('/chat')}
             className="flex-1 bg-[#1A1A2E] p-4 rounded-[2rem] border border-dashed border-[#00FF88]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-center items-center text-center cursor-pointer hover:border-[#00FF88] transition-colors group"
           >
             <div className="w-10 h-10 rounded-full bg-[#0A0A0A] flex items-center justify-center mb-2 group-hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] transition-shadow">
                <Camera className="w-5 h-5 text-[#00FF88]" />
             </div>
             <p className="text-[10px] font-bold text-white uppercase tracking-wider leading-tight mb-1">Analyze Food</p>
             <span className="text-[8px] font-black text-[#0A0A0A] bg-[#00FF88] px-2 py-0.5 rounded-full uppercase shadow-[0_0_10px_rgba(0,255,136,0.3)]">Upload</span>
           </div>
        </motion.div>

        {/* Mini weekly preview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="col-span-2 bg-[#1A1A2E] p-5 rounded-[2rem] border border-[#00FF88]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] mb-8"
        >
           <h3 className="text-[10px] font-bold mb-3 uppercase text-[#00FF88] tracking-widest">7-Day Progress</h3>
           <div className="flex justify-between">
              {['M','T','W','T','F','S','S'].map((day, i) => (
                <div key={i} className={`flex flex-col items-center p-2 rounded-xl border transition-colors ${i === 0 ? 'bg-[#0A0A0A] border-[#00FF88] shadow-[0_0_15px_rgba(0,255,136,0.2)]' : 'bg-[#0A0A0A] border-[#222]'}`}>
                   <span className={`text-[9px] font-bold mb-1.5 ${i === 0 ? 'text-white' : 'text-gray-600'}`}>{day}</span>
                   {i === 0 ? (
                     <div className="w-5 h-5 rounded-full bg-[#00FF88] shadow-[0_0_10px_rgba(0,255,136,0.5)] flex items-center justify-center">
                       <Check className="w-3 h-3 text-[#0A0A0A]" />
                     </div>
                   ) : (
                     <div className="w-5 h-5 rounded-full border border-[#333]"></div>
                   )}
                </div>
              ))}
           </div>
        </motion.div>

      </div>

      {user.role !== 'admin' && user.subscriptionPlan === 'Free' && (
        <div className="fixed bottom-20 left-4 right-4 bg-[#1A1A2E] border border-[#00FF88]/50 p-3 rounded-2xl flex items-center justify-between shadow-[0_0_30px_rgba(0,0,0,0.8)] z-40">
          <div className="flex items-center gap-3">
             <div className="bg-[#0A0A0A] p-2 rounded-lg text-[10px] font-black text-[#00FF88] border border-[#00FF88]/30 tracking-wider shadow-[0_0_10px_rgba(0,255,136,0.2)]">AD</div>
             <div className="text-left">
                <p className="text-xs font-bold text-white leading-tight mb-0.5 drop-shadow-md">Optimum Nutrition Whey</p>
                <p className="text-[9px] text-[#00FF88] font-medium opacity-80">Build muscle faster. 24g protein.</p>
             </div>
          </div>
          <button className="bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] px-3 py-1.5 rounded-xl text-[10px] font-black tracking-wider shadow-[0_0_10px_rgba(0,255,136,0.3)]">Shop</button>
        </div>
      )}
    </div>
  );
}
