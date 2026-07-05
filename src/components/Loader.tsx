import { motion } from 'framer-motion';

interface Props {
  size?: 'sm' | 'md' | 'lg';
  color?: 'violet' | 'amber' | 'white';
}

export default function Loader({ size = 'md', color = 'violet' }: Props) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  const colors = {
    violet: 'border-violet-200 border-t-violet-600',
    amber: 'border-amber-100 border-t-amber-500',
    white: 'border-white/30 border-t-white',
  };

  return (
    <div className="flex items-center justify-center p-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className={`${sizes[size]} ${colors[color]} rounded-full`}
      />
    </div>
  );
}

export function LoadingOverlay() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
      <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex flex-col items-center gap-3">
        <Loader size="lg" />
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Processing...</p>
      </div>
    </div>
  );
}
