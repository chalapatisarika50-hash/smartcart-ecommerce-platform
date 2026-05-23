import React, { useState } from 'react';
import { Mail, Key, UserPlus, FileSignature } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Register() {
  const { register, navigateTo, showToast } = useApp();

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Please fill out all registration fields.', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    if (password.length < 6) {
      showToast('Password must be at least 6 characters.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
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
            🌸
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight font-sans">
          Create Account!
        </h1>
        <p className="text-xs text-gray-400 leading-relaxed font-semibold">
          Join clean, premium and cute SmartCart collection experiences now.
        </p>
      </div>

      {/* Register Card Form */}
      <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-xl text-left">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-450 uppercase tracking-widest flex items-center gap-1.5">
              <FileSignature className="h-3.5 w-3.5 text-indigo-400" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="Your display name"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-450 uppercase tracking-widest flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-pink-400" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="customer@example.com"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-455 uppercase tracking-widest flex items-center gap-1.5">
              <Key className="h-3.5 w-3.5 text-indigo-400" />
              <span>Password (min. 6 characters)</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="Build a strong password"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 dark:text-gray-455 uppercase tracking-widest flex items-center gap-1.5">
              <Key className="h-3.5 w-3.5 text-pink-400" />
              <span>Confirm Password</span>
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/35 dark:border-gray-805 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
              placeholder="Confirm it again"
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
              <span>Sign Up Securely</span>
            )}
          </button>

        </form>
      </div>

      {/* Bottom redirection */}
      <p className="text-xs text-gray-500 font-semibold">
        Already have a SmartCart member key?{' '}
        <button
          onClick={() => navigateTo('Login')}
          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline hover:cursor-pointer"
        >
          Sign In instead
        </button>
      </p>

    </div>
  );
}
