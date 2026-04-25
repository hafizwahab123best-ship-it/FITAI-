import { motion } from 'motion/react';
import { Check, ArrowLeft, Trophy, Zap, Crown, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';
import { toast } from 'react-hot-toast';

interface PaywallScreenProps {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
}

const PLANS = [
  {
    id: 'pro',
    name: 'Pro',
    price: '$20',
    period: '/month',
    icon: Zap,
    color: 'text-white',
    bgColor: 'bg-[#222]',
    features: ['Unlimited AI Chat', 'All Workout Plans Unlocked', 'No Ads']
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$30',
    period: '/month',
    icon: Crown,
    color: 'text-[#0A0A0A]',
    bgColor: 'bg-gradient-to-br from-[#00FF88] to-[#00CC6A]',
    highlight: true,
    features: ['Everything in Pro', 'AI Workout Generation', 'Body Analysis', 'Priority Support']
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: '$200',
    period: '/year',
    icon: Flame,
    color: 'text-white',
    bgColor: 'bg-[#222]',
    features: ['Life-time Everything', 'VIP Profile Badge', 'Early Access Features']
  }
];

export default function PaywallScreen({ user, updateUser }: PaywallScreenProps) {
  const navigate = useNavigate();

  const handleSubscribe = async (plan: any) => {
    toast.loading(`Initializing ${plan.name} subscription...`);
    
    // Simulate network delay and checkout logic since backend doesn't exist yet
    setTimeout(() => {
      toast.dismiss();
      toast.success(`Successfully upgraded to ${plan.name}!`);
      updateUser({ subscriptionPlan: plan.name as 'Pro' | 'Premium' | 'Unlimited' });
      navigate('/');
    }, 1500);
  };

  return (
    <div className="p-6 space-y-8 pb-32 bg-[#0A0A0A] min-h-screen">
      <header className="relative">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-0 left-0 w-10 h-10 bg-[#1A1A2E] rounded-full flex items-center justify-center border border-[#00FF88]/50 shadow-[0_0_10px_rgba(0,255,136,0.2)] text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center pt-2">
          <h1 className="text-2xl font-black italic text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.6)]">CHOOSE YOUR PATH</h1>
          <p className="text-gray-400 font-medium">Unlock your full potential</p>
        </div>
      </header>

      <div className="space-y-6">
        {PLANS.map((plan) => (
          <motion.div
            key={plan.id}
            whileHover={{ scale: 1.02 }}
            className={cn(
              "relative p-6 rounded-[2.5rem] border overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.5)]",
              plan.highlight ? "border-[#00FF88] bg-[#1A1A2E] shadow-[0_0_25px_rgba(0,255,136,0.2)]" : "border-[#00FF88]/20 bg-[#1A1A2E]"
            )}
          >
            {plan.highlight && (
              <div className="absolute top-4 right-6 bg-[#00FF88]/20 text-[#00FF88] text-[10px] font-black uppercase px-3 py-1 rounded-full border border-[#00FF88]/50 shadow-[0_0_10px_rgba(0,255,136,0.3)]">
                BEST VALUE
              </div>
            )}
             
            <div className="flex items-center gap-4 mb-6">
              <div className={cn("w-14 h-14 rounded-[1.2rem] flex items-center justify-center shadow-lg", plan.bgColor)}>
                <plan.icon className={cn("w-8 h-8", plan.color)} />
              </div>
              <div>
                <h3 className="text-xl font-black italic text-white drop-shadow-sm">{plan.name.toUpperCase()}</h3>
                <div className="flex items-baseline text-white">
                  <span className="text-2xl font-black drop-shadow-sm">{plan.price}</span>
                  <span className="text-sm text-gray-400 font-bold ml-1">{plan.period}</span>
                </div>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00FF88]/10 flex items-center justify-center flex-shrink-0 border border-[#00FF88]/30 shadow-[inset_0_0_5px_rgba(0,255,136,0.2)]">
                    <Check className="w-3 h-3 text-[#00FF88]" />
                  </div>
                  <span className="text-xs text-gray-300 font-bold uppercase tracking-widest leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan)}
              className={cn(
                "w-full py-4 rounded-[1.2rem] font-black uppercase tracking-widest text-xs transition-all shadow-md",
                plan.highlight ? "bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(0,255,136,0.5)]" : "bg-[#0A0A0A] text-white border border-[#333] hover:border-[#00FF88]/50 hover:text-[#00FF88]"
              )}
            >
              Choose {plan.name}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
