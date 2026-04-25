import { motion } from 'motion/react';
import { ArrowLeft, Moon, Globe, Bell, Trash2, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';
import { useRef } from 'react';
import { toast } from 'react-hot-toast';

interface SettingsScreenProps {
  user: UserProfile;
}

export default function SettingsScreen({ user }: SettingsScreenProps) {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        // Save globally so all users see it
        localStorage.setItem('fitai_owner_photo', url);
        
        // Also update the current admin's object directly
        const saved = localStorage.getItem('fitai_user');
        if (saved) {
           const parsed = JSON.parse(saved);
           parsed.ownerPhotoUrl = url;
           localStorage.setItem('fitai_user', JSON.stringify(parsed));
        }

        toast.success("Owner photo updated (Uploaded to Storage)", { icon: '☁️' });
        window.location.reload();
      };
      reader.readAsDataURL(file);
    }
  };

  // Load photo from global storage first, then fallback to user object
  const ownerPhotoUrl = (() => {
     const globalPhoto = localStorage.getItem('fitai_owner_photo');
     if (globalPhoto) return globalPhoto;
     if (user.role === 'admin' && user.ownerPhotoUrl) return user.ownerPhotoUrl;
     return null;
  })();

  return (
    <div className="p-6 space-y-8 pb-32 bg-[#0A0A0A] min-h-screen">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-[#1A1A2E] rounded-full flex items-center justify-center border border-[#00FF88]/50 shadow-[0_0_10px_rgba(0,255,136,0.2)] text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-black italic text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">SETTINGS</h1>
      </header>

      <section className="space-y-4">
        <h3 className="text-[10px] font-bold text-[#00FF88] uppercase tracking-widest pl-2 drop-shadow-sm">Preferences</h3>
        <div className="bg-[#1A1A2E] border border-[#00FF88]/30 overflow-hidden flex flex-col rounded-[2rem] shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <div className="p-4 border-b border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-gray-400" />
              <span className="font-bold text-white">Dark Mode</span>
            </div>
            <div className="w-10 h-6 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] rounded-full p-1 flex justify-end shadow-[0_0_10px_rgba(0,255,136,0.3)]">
              <div className="w-4 h-4 bg-[#0A0A0A] rounded-full" />
            </div>
          </div>
          <div className="p-4 border-b border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-400" />
              <span className="font-bold text-white">Language</span>
            </div>
            <span className="text-xs text-[#00FF88] font-bold uppercase tracking-widest">English</span>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-gray-400" />
              <span className="font-bold text-white">Notifications</span>
            </div>
            <div className="w-10 h-6 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] rounded-full p-1 flex justify-end shadow-[0_0_10px_rgba(0,255,136,0.3)]">
              <div className="w-4 h-4 bg-[#0A0A0A] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-[10px] font-bold text-[#00FF88] uppercase tracking-widest pl-2 drop-shadow-sm">Danger Zone</h3>
        <button className="w-full bg-[#1A1A2E] border border-red-500/50 p-4 rounded-[2rem] flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10 transition-colors shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <Trash2 className="w-5 h-5" />
          <span className="font-bold">Delete Account & Data</span>
        </button>
      </section>

      <section className="space-y-4 pt-8">
        <div className="bg-[#1A1A2E] border border-[#00FF88]/50 p-6 rounded-[2.5rem] flex flex-col items-center text-center space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(0,255,136,0.05)]">
          
          <div 
            onClick={() => user.role === 'admin' ? fileInputRef.current?.click() : null}
            className={`w-32 h-32 rounded-full overflow-hidden border-4 border-[#00FF88] shadow-[0_0_20px_rgba(0,255,136,0.4)] flex flex-col items-center justify-center relative ${user.role === 'admin' ? 'cursor-pointer hover:border-white transition-colors' : ''}`}
          >
             {ownerPhotoUrl ? (
                <img src={ownerPhotoUrl} alt="Owner" className="w-full h-full object-cover" />
             ) : (
                <div className="w-full h-full bg-[#0A0A0A] flex flex-col items-center justify-center p-2 text-center text-[#00FF88] space-y-1">
                   <Camera className="w-8 h-8" />
                   <span className="text-[9px] font-black uppercase leading-tight tracking-widest opacity-80 mt-1">
                     {user.role === 'admin' ? 'Tap to change photo' : 'No Photo'}
                   </span>
                </div>
             )}
             {user.role === 'admin' && ownerPhotoUrl && (
               <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                 <Camera className="w-8 h-8 text-white mb-1" />
                 <span className="text-[9px] font-black text-white uppercase leading-tight tracking-widest">
                   Tap to change photo
                 </span>
               </div>
             )}
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handlePhotoUpload} 
          />

          <div>
            <h2 className="font-black text-xl text-white">Abdul Wahab</h2>
            <p className="text-[10px] text-[#00FF88] uppercase font-black tracking-widest mt-1">Owner & Creator</p>
          </div>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#00FF88]/30 to-transparent my-2" />
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest space-y-1.5">
            <p className="text-white drop-shadow-sm">FitAI – Smart Gym Coach v1.0.0</p>
            <p>hafizwahab123best@gmail.com</p>
          </div>
          <div className="flex gap-4 pt-4">
            <button className="text-[10px] font-bold uppercase text-gray-500 hover:text-white transition-colors">Privacy Policy</button>
            <button className="text-[10px] font-bold uppercase text-gray-500 hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </section>
    </div>
  );
}
