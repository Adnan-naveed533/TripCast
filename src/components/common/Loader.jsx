import { Loader2 } from 'lucide-react';

export default function Loader({ message = 'Loading live mountain weather...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900"
    >
      <Loader2 className="h-8 w-8 animate-spin text-emerald-600 dark:text-emerald-400" />
      <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">{message}</p>
    </div>
  );
}