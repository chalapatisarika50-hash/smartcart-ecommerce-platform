import React, { useState } from 'react';
import { Mail, Key, LogIn, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, navigateTo, showToast } = useApp();

  const [email, setEmail] = useState<string>('user@smartcart.com');
  const [password, setPassword] = useState<string>('user123');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter both email and password.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      // Local state toast alerts handled inside AppContext.tsx
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 transition-colors duration-200 animate-fade-in text-center space-y-6 pb-24">
      
      {/* Visual Header */}
      <div className="space-y-2">
        <div className="relative w-14 h-14 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 to-indigo-400 rounded-2xl blur-md opacity-50 animate-pulse-glow" />
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center mx-auto text-xl text-white shadow-md">
            🎀
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight font-sans">
          Welcome Back!
        </h1>
        <p className="text-xs text-gray-400 leading-relaxed font-semibold">
          Unlock your custom shopping bag, trace pending order codes, and save cute products.
        </p>
      </div>

      {/* Login Card Form */}
      <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-xl text-left">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-450 uppercase tracking-widest flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-indigo-400" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="user@smartcart.com"
              required
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-gray-400 dark:text-gray-450 uppercase tracking-widest flex items-center gap-1.5">
                <Key className="h-3.5 w-3.5 text-pink-400" />
                <span>Password</span>
              </label>
              <button
                type="button"
                onClick={() => showToast('Forgot Password is demo UI. Use seeded accounts below!', 'info')}
                className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Forgot?
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="Your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 active:scale-95 text-white font-extrabold rounded-full text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-505/20 transition-all uppercase tracking-widest animate-pulse-glow"
          >
            {submitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Sign In Securely</span>
            )}
          </button>

        </form>
      </div>

      {/* Seeding credentials showcase alert */}
      <div className="p-5 bg-gradient-to-tr from-white to-indigo-50/30 dark:from-gray-900 dark:to-gray-900/20 border border-indigo-100/30 dark:border-white/5 rounded-3xl text-left space-y-2.5 shadow-sm text-xs text-gray-600 dark:text-gray-400">
        <p className="font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest text-[10px] flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-pink-405 fill-current" />
          <span>Demo Sandbox Seed Profiles</span>
        </p>
        <p className="leading-relaxed text-[11px] font-semibold">
          Pre-seeded MongoDB accounts for rapid catalog testing:
        </p>
        <div className="grid grid-cols-2 gap-3 text-[10px] font-mono select-all">
          <div className="p-2.5 bg-white dark:bg-gray-950 border border-indigo-50 dark:border-gray-850 rounded-2xl hover:border-pink-300 transition-colors">
            <span className="font-bold text-gray-800 dark:text-gray-300">Customer Acc:</span>
            <p className="text-indigo-600 dark:text-indigo-400 font-bold truncate">user@smartcart.com</p>
            <p className="text-gray-450">pass: user123</p>
          </div>
          <div className="p-2.5 bg-white dark:bg-gray-955 border border-indigo-50 dark:border-gray-850 rounded-2xl hover:border-pink-300 transition-colors">
            <span className="font-bold text-gray-800 dark:text-gray-300">Store Admin Acc:</span>
            <p className="text-indigo-600 dark:text-indigo-400 font-bold truncate">admin@smartcart.com</p>
            <p className="text-gray-450">pass: admin123</p>
          </div>
        </div>
      </div>

      {/* Bottom redirection */}
      <p className="text-xs text-gray-500 font-semibold">
        New to SmartCart?{' '}
        <button
          onClick={() => navigateTo('Register')}
          className="font-bold text-indigo-600 dark:text-indigo-455 hover:underline hover:cursor-pointer"
        >
          Create an account instead
        </button>
      </p>

    </div>
  );
}
