import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import BottomNav from './components/layout/BottomNav';
import HomeScreen from './screens/HomeScreen';
import WorkoutPlanScreen from './screens/WorkoutPlanScreen';
import ExerciseDetailScreen from './screens/ExerciseDetailScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import PaywallScreen from './screens/PaywallScreen';
import AdminDashboard from './screens/AdminDashboard';
import LoginScreen from './screens/LoginScreen';
import SettingsScreen from './screens/SettingsScreen';
import PaywallPopup from './components/PaywallPopup';
import { UserProfile } from './types';
import { WifiOff, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function HeaderCredits({ user }: { user: UserProfile }) {
  const location = useLocation();
  if (user.role === 'admin' || location.pathname === '/login' || location.pathname === '/admin') return null;

  return (
    <div className="absolute top-4 right-4 z-50">
      <motion.div 
        key={user.aiCredits}
        initial={{ scale: 1.1, color: '#00FF88' }}
        animate={{ scale: 1, color: '#FFF' }}
        className="flex items-center bg-[#1A1A2E] border border-[#00FF88] rounded-full px-3 py-1.5 shadow-[0_0_10px_rgba(0,255,136,0.3)] transition-colors"
      >
        <span className="text-xs font-black tracking-wider">⚡ {user.aiCredits} Credits</span>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    let savedUser = null;
    const saved = localStorage.getItem('fitai_user');
    if (saved) {
      savedUser = JSON.parse(saved);
      
      // Credit check & reset
      if (savedUser && savedUser.role !== 'admin') {
        const lastReset = new Date(savedUser.lastCreditReset || 0);
        const now = new Date();
        // Check if midnight passed
        if (lastReset.getDate() !== now.getDate() || lastReset.getMonth() !== now.getMonth() || lastReset.getFullYear() !== now.getFullYear()) {
          savedUser.aiCredits = 500;
          savedUser.lastCreditReset = now.getTime();
          localStorage.setItem('fitai_user', JSON.stringify(savedUser));
        }
      }
      setUser(savedUser);
    }
    
    // Interval to check for midnight crossing
    const checkMidnight = setInterval(() => {
      const ustr = localStorage.getItem('fitai_user');
      if (ustr) {
        const u = JSON.parse(ustr);
        if (u.role !== 'admin') {
          const lr = new Date(u.lastCreditReset || 0);
          const n = new Date();
          if (lr.getDate() !== n.getDate() || lr.getMonth() !== n.getMonth() || lr.getFullYear() !== n.getFullYear()) {
            u.aiCredits = 500;
            u.lastCreditReset = n.getTime();
            localStorage.setItem('fitai_user', JSON.stringify(u));
            setUser((prev) => prev ? { ...prev, aiCredits: 500, lastCreditReset: n.getTime() } : prev);
          }
        }
      }
    }, 60000); // Expose interval check every minute

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(checkMidnight);
    };
  }, []);

  const updateUser = (data: Partial<UserProfile>) => {
    if (!user) return;
    const newUser = { ...user, ...data };
    setUser(newUser);
    localStorage.setItem('fitai_user', JSON.stringify(newUser));
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#00FF88] selection:text-black">
        <div className="max-w-md mx-auto min-h-screen relative pb-24 border-x border-[#111]">
          
          {isOffline && (
            <div className="bg-red-500 text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-4 flex items-center justify-center gap-2 z-50 relative">
              <WifiOff className="w-3 h-3" />
              {user?.subscriptionPlan === 'Free' ? 'Offline - Limited Access' : 'Offline Mode - Data will sync'}
            </div>
          )}

          {user && <HeaderCredits user={user} />}

          <Routes>
            {!user ? (
              <>
                <Route path="/" element={<LoginScreen setUser={(u) => {
                  setUser(u);
                  localStorage.setItem('fitai_user', JSON.stringify(u));
                }} />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<HomeScreen user={user} />} />
                <Route path="/workouts" element={<WorkoutPlanScreen user={user} isOffline={isOffline} />} />
                <Route path="/exercise/:id" element={<ExerciseDetailScreen user={user} isOffline={isOffline} updateUser={updateUser} />} />
                <Route path="/chat" element={<ChatScreen user={user} updateUser={updateUser} isOffline={isOffline} />} />
                <Route path="/profile" element={<ProfileScreen user={user} updateUser={updateUser} />} />
                <Route path="/paywall" element={<PaywallScreen user={user} updateUser={updateUser} />} />
                <Route path="/settings" element={<SettingsScreen user={user} />} />
                
                {/* Admin Only */}
                {user.role === 'admin' && (
                  <Route path="/admin" element={<AdminDashboard />} />
                )}
                
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
          
          {user && <BottomNav user={user} />}
        </div>
        <Toaster position="top-center" toastOptions={{
          style: {
            background: '#1A1A2E',
            color: '#fff',
            border: '1px solid #00FF88'
          }
        }} />
        <PaywallPopup />
      </div>
    </Router>
  );
}
