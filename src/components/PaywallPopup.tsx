import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { X, Zap, Crown } from 'lucide-react';

export default function PaywallPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleShow = () => setIsOpen(true);
    window.addEventListener('show-paywall', handleShow);
    return () => window.removeEventListener('show-paywall', handleShow);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleUpgrade = () => {
    setIsOpen(false);
    navigate('/paywall');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-[#1A1A2E] border border-[#00FF88] rounded-[2rem] p-6 shadow-[0_0_30px_rgba(0,255,136,0.2)] z-[101]"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col items-center text-center mt-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#00FF88] to-[#00CC6A] rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,136,0.3)]">
                <Crown className="w-8 h-8 text-[#0A0A0A]" />
              </div>
              <h2 className="text-2xl font-black italic text-white mb-2">OUT OF CREDITS</h2>
              <p className="text-sm text-gray-400 font-bold uppercase tracking-widest leading-relaxed mb-6">
                You've used all your AI credits for today. Upgrade to Pro for unlimited access or wait until tomorrow.
              </p>
              
              <button
                onClick={handleUpgrade}
                className="w-full py-4 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] shadow-[0_0_15px_rgba(0,255,136,0.3)] transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Upgrade Now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
