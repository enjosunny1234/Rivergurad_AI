import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FuturisticCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const FuturisticCard: React.FC<FuturisticCardProps> = ({ children, className = '', onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.015, y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      onClick={onClick}
      className={`relative bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-cyan-500/60 rounded-2xl p-5 shadow-2xl overflow-hidden group transition-all duration-300 ${className}`}
    >
      {/* Dynamic gradient reflection streak */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
