import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Repeat, Trophy, ChevronRight, EyeOff, WifiOff, RotateCcw } from 'lucide-react';
import { WEEKLY_PLAN } from '../constants';
import { Exercise, UserProfile } from '../types';
import { toast } from 'react-hot-toast';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import CartoonCharacter from '../components/CartoonCharacter';

interface ExerciseDetailProps {
  user: UserProfile;
  isOffline: boolean;
  updateUser: (data: Partial<UserProfile>) => void;
}

export default function ExerciseDetailScreen({ user, isOffline, updateUser }: ExerciseDetailProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hasPaidToView, setHasPaidToView] = useState(false);
  const orbitRef = useRef<any>(null);

  // Find exercise in our static plan (mock)
  const exercise = WEEKLY_PLAN
    .flatMap(day => day.exercises)
    .find(ex => ex.id === id);

  useEffect(() => {
    // Only charge once per visit to the screen, owner doesn't pay
    if (user.role !== 'admin' && !hasPaidToView && user.subscriptionPlan === 'Free' && !isOffline) {
      if (user.aiCredits >= 5) {
        updateUser({ aiCredits: Math.max(0, user.aiCredits - 5) });
        setHasPaidToView(true);
        toast.success('-5 Credits for 3D View');
      } else {
        window.dispatchEvent(new Event('show-paywall'));
      }
    }
  }, [hasPaidToView, user.subscriptionPlan, isOffline, user.aiCredits, updateUser, user.role]);

  if (!exercise) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center bg-[#0A0A0A]">
        <h2 className="text-2xl font-bold mb-4 text-white">Exercise not found</h2>
        <button onClick={() => navigate(-1)} className="bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] px-6 py-2 rounded-[1.2rem] font-black uppercase tracking-wide shadow-[0_0_15px_rgba(0,255,136,0.5)] hover:scale-105 transition-transform">Go Back</button>
      </div>
    );
  }

  const canView3D = user.role === 'admin' || user.subscriptionPlan !== 'Free' || (!isOffline && user.aiCredits >= 5) || hasPaidToView;

  const handleManualRotate = () => {
    if (orbitRef.current) {
       // add some rotation to manual button spin
       orbitRef.current.setAzimuthalAngle(orbitRef.current.getAzimuthalAngle() + Math.PI / 4);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A]">
      {/* Visual Header */}
      <div className="relative h-[400px] bg-[#0A0A0A] overflow-hidden">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-10 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        {canView3D && (
          <button
            onClick={handleManualRotate}
            className="absolute top-6 right-6 z-10 bg-[#1A1A2E] text-white border border-[#00FF88] px-3 py-1.5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,255,136,0.3)] hover:bg-gradient-to-r hover:from-[#00FF88] hover:to-[#00CC6A] hover:border-transparent hover:text-black transition-all text-xs font-bold uppercase tracking-wider"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            Rotate
          </button>
        )}

        <div className="absolute inset-0 flex items-center justify-center">
          {canView3D ? (
             <div style={{ width: '100%', height: '300px' }}>
               <Canvas camera={{ position: [0, 1, 4], fov: 50 }}>
                 <ambientLight intensity={0.5} />
                 <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
                 <Environment preset="city" />
                 <CartoonCharacter animationName={exercise.name} />
                 <OrbitControls ref={orbitRef} autoRotate autoRotateSpeed={1.0} enablePan={false} enableZoom={false} />
               </Canvas>
             </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center space-y-2">
              <WifiOff className="w-12 h-12 text-[#222]" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#00FF88] opacity-70 max-w-[200px]">3D View Disabled</p>
              {user.subscriptionPlan === 'Free' && user.aiCredits < 5 && (
                 <p className="text-[10px] text-gray-500 font-bold uppercase">Not enough credits</p>
              )}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--tailwind-bg-opacity, #0A0A0A)] to-transparent pointer-events-none" />
      </div>

      <div className="p-6 -mt-12 relative z-10 space-y-8 bg-[#0A0A0A] border-t border-[#00FF88]/50 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,255,136,0.1)]">
        <header className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black bg-[#00FF88]/20 border border-[#00FF88]/50 text-[#00FF88] shadow-[0_0_10px_rgba(0,255,136,0.1)] px-2 py-0.5 rounded uppercase tracking-widest">{exercise.muscleGroup}</span>
            <span className="text-[10px] font-black bg-[#222] text-gray-400 px-2 py-0.5 rounded uppercase tracking-widest border border-[#333]">Strength</span>
          </div>
          <h1 className="text-4xl font-black italic text-white drop-shadow-sm">{exercise.name.toUpperCase()}</h1>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#1A1A2E] p-4 rounded-[1.5rem] border border-[#00FF88]/30 flex flex-col items-center gap-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            <Repeat className="w-5 h-5 text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]" />
            <div className="text-center">
              <p className="text-lg font-black text-white">{exercise.sets}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Sets</p>
            </div>
          </div>
          <div className="bg-[#1A1A2E] p-4 rounded-[1.5rem] border border-[#00FF88]/30 flex flex-col items-center gap-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            <Trophy className="w-5 h-5 text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]" />
            <div className="text-center">
              <p className="text-lg font-black text-white">{exercise.reps}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Reps</p>
            </div>
          </div>
          <div className="bg-[#1A1A2E] p-4 rounded-[1.5rem] border border-[#00FF88]/30 flex flex-col items-center gap-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            <Clock className="w-5 h-5 text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]" />
            <div className="text-center">
              <p className="text-lg font-black text-white">{exercise.restTime}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Rest</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <section className="space-y-4 pb-12">
          <h3 className="text-xl font-bold flex items-center gap-2 text-white">
            <div className="w-1.5 h-6 bg-[#00FF88] rounded-full shadow-[0_0_8px_#00FF88]" />
            INSTRUCTIONS
          </h3>
          <div className="space-y-4">
            {exercise.instructions.map((step, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1A1A2E] border border-[#00FF88]/30 shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center text-sm font-black text-gray-400 group-hover:bg-[#00FF88] group-hover:text-[#0A0A0A] group-hover:shadow-[0_0_15px_rgba(0,255,136,0.5)] transition-all">
                  {i + 1}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed pt-1 group-hover:text-white transition-colors">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Finish Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            updateUser({ streak: user.streak + 1 });
            navigate('/workouts');
            toast.success('Workout Session Completed! 🎉');
          }}
          className="w-full bg-[#1A1A2E] border border-[#00FF88]/50 text-white p-6 rounded-[2rem] font-black italic flex items-center justify-between hover:bg-[#00FF88]/10 hover:border-[#00FF88] transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)] group"
        >
          <span className="group-hover:text-[#00FF88] transition-colors drop-shadow-sm">MARK AS COMPLETE</span>
          <ChevronRight className="w-6 h-6 text-[#00FF88] group-hover:translate-x-1 transition-transform drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]" />
        </motion.button>
      </div>
    </div>
  );
}
