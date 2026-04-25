import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, MessageSquare, User, Crown, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';
import { UserProfile } from '../../types';

export default function BottomNav({ user }: { user?: UserProfile }) {
  const links = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/workouts', icon: Dumbbell, label: 'Train' },
    { to: '/chat', icon: MessageSquare, label: 'Chat' },
    { to: '/paywall', icon: Crown, label: 'Pro' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  if (user?.role === 'admin') {
    links.push({ to: '/admin', icon: ShieldAlert, label: 'Admin' });
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-24 flex justify-center items-center px-4 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-50 pointer-events-none">
      <div className="bg-[#1A1A2E] border border-[#00FF88]/20 rounded-3xl p-2 flex space-x-1 w-full shadow-[0_10px_30px_rgba(0,0,0,0.8),inset_0_0_10px_rgba(0,255,136,0.1)] pointer-events-auto">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex-1 flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300",
                isActive 
                  ? "bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] shadow-[inset_0_0_10px_rgba(0,255,136,0.2)]" 
                  : "opacity-50 hover:opacity-100 text-gray-400 border border-transparent hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                   <div className="w-1.5 h-1.5 rounded-full bg-[#00FF88] mb-1 shadow-[0_0_8px_#00FF88]"></div>
                ) : (
                   <Icon className="w-5 h-5 mb-1" />
                )}
                <span className={cn(
                  "text-[9px] uppercase font-black tracking-widest",
                  isActive ? "text-[#00FF88] drop-shadow-sm" : "text-gray-400"
                )}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
