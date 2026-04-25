import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, DollarSign, TrendingUp, BarChart3, ArrowLeft, ShieldAlert, Key, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { toast } from 'react-hot-toast';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  
  // Payment settings state
  const [stripeSecretKey, setStripeSecretKey] = useState('');
  const [stripePublishableKey, setStripePublishableKey] = useState('');
  const [bankAccountName, setBankAccountName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');

  useEffect(() => {
    // Load existing settings if any
    const saved = localStorage.getItem('fitai_user');
    if (saved) {
      const u = JSON.parse(saved);
      if (u.adminSettings) {
        setStripeSecretKey(u.adminSettings.stripeSecretKey || '');
        setStripePublishableKey(u.adminSettings.stripePublishableKey || '');
        setBankAccountName(u.adminSettings.bankAccountName || '');
        setBankAccountNumber(u.adminSettings.bankAccountNumber || '');
        setBankName(u.adminSettings.bankName || '');
        setPaypalEmail(u.adminSettings.paypalEmail || '');
      }
    }

    // Mock the backend API response since this is frontend-only
    setTimeout(() => {
      setStats({
        totalUsers: 14205,
        revenue: 45200,
        activeUsers: [600, 700, 500, 900, 800, 1100, 1500],
        mostViewed: [
          { name: "Bench Press", views: 12053 },
          { name: "Squat", views: 9801 },
          { name: "Deadlift", views: 8520 }
        ]
      });
    }, 500);
  }, []);

  const handleSaveSettings = () => {
    const saved = localStorage.getItem('fitai_user');
    if (saved) {
      const u = JSON.parse(saved);
      u.adminSettings = {
        stripeSecretKey,
        stripePublishableKey,
        bankAccountName,
        bankAccountNumber,
        bankName,
        paypalEmail
      };
      localStorage.setItem('fitai_user', JSON.stringify(u));
      toast.success('Payment Settings Saved', { icon: '🏦' });
    }
  };

  if (!stats) return <div className="p-12 text-center text-[#00FF88] font-bold">LOADING VAULT...</div>;

  const chartData = stats.activeUsers.map((val: number, i: number) => ({
    day: `Day ${i + 1}`,
    users: val
  }));

  return (
    <div className="p-6 space-y-8 pb-32 bg-[#0A0A0A] min-h-screen">
      <header className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#1A1A2E] rounded-xl border border-[#00FF88]/50 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-2xl font-black italic text-[#00FF88] drop-shadow-[0_0_5px_rgba(0,255,136,0.6)]">OWNER PANEL</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-tight">Abdul Wahab</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#1A1A2E] p-4 rounded-3xl border border-[#00FF88]/30 space-y-2 relative overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <Users className="w-12 h-12 text-[#0A0A0A] absolute -right-2 -bottom-2 opacity-50" />
          <div className="relative z-10">
            <span className="text-[10px] text-[#00FF88] font-black uppercase tracking-widest">Total Users</span>
            <p className="text-3xl font-black italic text-white">{stats.totalUsers.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-[#1A1A2E] p-4 rounded-3xl border border-[#00FF88]/30 space-y-2 relative overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <DollarSign className="w-12 h-12 text-[#0A0A0A] absolute -right-2 -bottom-2 opacity-50" />
          <div className="relative z-10">
            <span className="text-[10px] text-[#00FF88] font-black uppercase tracking-widest">Revenue</span>
            <p className="text-3xl font-black italic text-white">${stats.revenue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Active Users Chart */}
      <section className="bg-[#1A1A2E] p-6 rounded-[2.5rem] border border-[#00FF88]/30 h-80 space-y-4 shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-[#00FF88]" />
          <h3 className="text-sm font-black italic text-white">DAILY ACTIVE USERS</h3>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            <XAxis dataKey="day" hide />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ background: '#0A0A0A', border: '1px solid #00FF88', borderRadius: '12px' }}
              itemStyle={{ color: '#00FF88', fontWeight: 'bold' }}
            />
            <Bar dataKey="users" radius={[6, 6, 0, 0]}>
              {chartData.map((_: any, index: number) => (
                <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#00FF88' : '#222'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* Payment Configuration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-[#00FF88]" />
          <h3 className="text-lg font-black italic text-white">PAYMENT SETTINGS</h3>
        </div>
        <div className="bg-[#1A1A2E] p-5 space-y-4 rounded-[2rem] border border-[#00FF88]/30 shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <p className="text-[10px] text-gray-400 italic">Note: All payments from users will be sent to this account.</p>
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">Stripe Secret Key</label>
            <input 
              type="text" 
              value={stripeSecretKey}
              onChange={(e) => setStripeSecretKey(e.target.value)}
              placeholder="sk_live_..." 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">Stripe Publishable Key</label>
            <input 
              type="text" 
              value={stripePublishableKey}
              onChange={(e) => setStripePublishableKey(e.target.value)}
              placeholder="pk_live_..." 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">Bank Account Name</label>
            <input 
              type="text" 
              value={bankAccountName}
              onChange={(e) => setBankAccountName(e.target.value)}
              placeholder="Abdul Wahab" 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">Bank Account Number</label>
            <input 
              type="text" 
              value={bankAccountNumber}
              onChange={(e) => setBankAccountNumber(e.target.value)}
              placeholder="IBAN or Account Number" 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">Bank Name</label>
            <input 
              type="text" 
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="e.g. Chase Bank" 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>
           <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#00FF88] tracking-widest uppercase">PayPal Email (Optional)</label>
            <input 
              type="email" 
              value={paypalEmail}
              onChange={(e) => setPaypalEmail(e.target.value)}
              placeholder="admin@paypal.com" 
              className="w-full bg-[#0A0A0A] border-[#222] rounded-xl text-xs py-3 px-3 border text-white focus:border-[#00FF88] outline-none" 
            />
          </div>

          <button onClick={handleSaveSettings} className="w-full py-4 bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] font-black uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:scale-[1.02] transition-transform mt-4">Save Payment Details</button>
        </div>
      </section>

      {/* Most Viewed Exercises */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#00FF88]" />
          <h3 className="text-lg font-black italic text-white">MOST VIEWED</h3>
        </div>
        <div className="space-y-3">
          {stats.mostViewed.map((ex: any, i: number) => (
             <div key={i} className="flex items-center justify-between p-4 bg-[#1A1A2E] rounded-2xl border border-[#222] shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
               <div className="flex items-center gap-4">
                 <span className="text-xl font-black text-gray-600">#0{i+1}</span>
                 <p className="font-bold text-white">{ex.name.toUpperCase()}</p>
               </div>
               <span className="font-black italic text-[#00FF88]">{ex.views} VIEWS</span>
             </div>
          ))}
        </div>
      </section>
    </div>
  );
}
