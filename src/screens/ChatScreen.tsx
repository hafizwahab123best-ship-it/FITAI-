import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Image as ImageIcon, Sparkles, User, Bot, Loader2, X } from 'lucide-react';
import { Message, UserProfile } from '../types';
import { chatWithAI, analyzeImage } from '../lib/gemini';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface ChatScreenProps {
  user: UserProfile;
  updateUser: (data: Partial<UserProfile>) => void;
  isOffline?: boolean;
}

export default function ChatScreen({ user, updateUser, isOffline }: ChatScreenProps) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'As-salamu alaykum! I am FitAI. How can I help you today? \nमैं आपकी फिटनैस और डाइट में किस तरह मदद कर सकता हूँ?', timestamp: Date.now() },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() && !selectedImage) return;

    if (isOffline) {
      toast.error('AI Chat requires internet connection');
      return;
    }

    const cost = selectedImage ? 25 : 10;
    
    if (user.role !== 'admin' && user.subscriptionPlan === 'Free' && user.aiCredits < cost) {
      window.dispatchEvent(new Event('show-paywall'));
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
      imageUrl: selectedImage || undefined,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      let aiResponse = '';
      if (newMessage.imageUrl) {
        aiResponse = await analyzeImage(newMessage.imageUrl, newMessage.content || "Analyze this fitness/food image.");
      } else {
        const history = messages.map(m => ({
          role: (m.role === 'assistant' ? 'model' : 'user') as 'user' | 'model',
          parts: [{ text: m.content }] as [{ text: string }]
        }));
        aiResponse = await chatWithAI(newMessage.content, history);
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'assistant', content: aiResponse, timestamp: Date.now() },
      ]);

      if (user.role !== 'admin' && user.subscriptionPlan === 'Free' && !isOffline) {
        updateUser({ aiCredits: Math.max(0, user.aiCredits - cost) });
      }
    } catch (error) {
      console.error(error);
      toast.error('AI had a brain freeze. Try again!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (isOffline && user.subscriptionPlan === 'Free') {
    return (
      <div className="flex flex-col h-[calc(100vh-80px)] items-center justify-center p-6 text-center bg-[#0A0A0A]">
        <Sparkles className="w-12 h-12 text-gray-600 mb-4 drop-shadow-sm" />
        <h2 className="text-xl font-black italic text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] mb-2">AI Chat Unavailable</h2>
        <p className="text-[#00FF88] text-sm uppercase tracking-widest font-bold">Please connect to the internet to chat with FitAI.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-[#0A0A0A]">
      <header className="p-4 border-b border-[#00FF88]/20 bg-[#1A1A2E]/80 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#00FF88] to-[#00CC6A] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,255,136,0.5)]">
            <Sparkles className="w-6 h-6 text-[#0A0A0A]" />
          </div>
          <div>
            <h1 className="font-black italic text-lg leading-tight text-white drop-shadow-sm">FITAI COACH</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse shadow-[0_0_5px_#00FF88]" />
              <span className="text-[10px] text-[#00FF88] font-black uppercase tracking-widest leading-none drop-shadow-[0_0_2px_rgba(0,255,136,0.8)]">AI Expert Online</span>
            </div>
          </div>
        </div>
        <div className="px-3 py-1.5 bg-[#0A0A0A] rounded-xl border border-[#00FF88]/50 shadow-[inset_0_0_10px_rgba(0,255,136,0.1)]">
          <span className="text-[10px] font-black text-[#00FF88] uppercase tracking-widest drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]">
            {user.role === 'admin' ? 'UNLIMITED' : (user.subscriptionPlan === 'Free' ? `⚡ ${user.aiCredits} CR` : 'UNLIMITED')}
          </span>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex w-full mb-4",
              m.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div className={cn(
              "flex gap-3 max-w-[85%]",
              m.role === 'user' ? "flex-row-reverse" : "flex-row"
            )}>
              <div className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1 shadow-md",
                m.role === 'user' ? "bg-[#222]" : "bg-gradient-to-br from-[#00FF88] to-[#00CC6A] shadow-[0_0_10px_rgba(0,255,136,0.3)]"
              )}>
                {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-[#0A0A0A]" />}
              </div>
              <div className="space-y-1.5">
                <div className={cn(
                  "p-4 rounded-[1.5rem] text-sm leading-relaxed",
                  m.role === 'user' 
                    ? "bg-[#1A1A2E] text-white rounded-tr-none border border-[#333] shadow-[0_5px_15px_rgba(0,0,0,0.3)]" 
                    : "bg-[#1A1A2E] text-white rounded-tl-none border border-[#00FF88]/30 shadow-[0_5px_15px_rgba(0,255,136,0.1)]"
                )}>
                  {m.imageUrl && (
                    <img src={m.imageUrl} alt="Uploaded" className="w-full h-48 object-cover rounded-xl mb-3 border border-[#00FF88]/50 shadow-inner" />
                  )}
                  <div className="markdown-body">
                    <Markdown>{m.content}</Markdown>
                  </div>
                </div>
                <p className="text-[9px] text-gray-400 font-bold px-1 tracking-widest uppercase text-end">
                  {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-[#1A1A2E] p-4 rounded-[1.5rem] rounded-tl-none border border-[#00FF88]/30 flex items-center gap-3 shadow-[0_5px_15px_rgba(0,255,136,0.1)]">
               <Loader2 className="w-4 h-4 text-[#00FF88] animate-spin drop-shadow-[0_0_5px_rgba(0,255,136,0.8)]" />
               <span className="text-xs text-[#00FF88] italic tracking-widest">FitAI is thinking...</span>
             </div>
          </div>
        )}
      </div>

      <footer className="p-4 bg-[#0A0A0A] border-t border-[#00FF88]/20 space-y-3 shadow-[0_-5px_15px_rgba(0,0,0,0.5)] z-10 relative">
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="relative w-20 h-20"
            >
              <img src={selectedImage} alt="Preview" className="w-full h-full object-cover rounded-[1rem] border-2 border-[#00FF88] shadow-[0_0_15px_rgba(0,255,136,0.3)]" />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-[#0A0A0A]"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="flex items-center gap-3 bg-[#1A1A2E] p-1.5 rounded-[2rem] border border-[#333] focus-within:border-[#00FF88] focus-within:shadow-[0_0_15px_rgba(0,255,136,0.2)] transition-all shadow-inner">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleImageSelect}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-gray-500 hover:text-[#00FF88] transition-colors rounded-full hover:bg-[#0A0A0A]"
          >
            <ImageIcon className="w-6 h-6" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything (English/Urdu)..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 text-white placeholder:text-gray-600 outline-none"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || (!input.trim() && !selectedImage)}
            className={cn(
              "p-3 rounded-full transition-all duration-300 shadow-md",
              input.trim() || selectedImage ? "bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-[#0A0A0A] scale-100 hover:shadow-[0_0_15px_rgba(0,255,136,0.5)]" : "bg-[#0A0A0A] text-gray-600 scale-90 border border-[#333]"
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
