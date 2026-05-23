import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast, hideToast } = useApp();

  if (!toast) return null;

  const { message, type } = toast;

  const bgColor = {
    success: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300',
    error: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300',
    info: 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800/40 text-indigo-800 dark:text-indigo-300'
  }[type];

  const Icon = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  }[type];

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-center gap-3 px-4 py-3 border rounded-xl shadow-lg shadow-black/5 backdrop-blur-md ${bgColor} transition-all max-w-sm`}>
        <Icon className="h-5 w-5 shrink-0" />
        <p className="text-sm font-medium pr-1">{message}</p>
        <button 
          onClick={hideToast}
          className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-current opacity-70 hover:opacity-100 shrink-0 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
