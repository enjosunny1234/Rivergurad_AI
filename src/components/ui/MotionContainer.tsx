import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface MotionContainerProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  glowOnHover?: boolean;
}

export const MotionContainer: React.FC<MotionContainerProps> = ({
  children,
  className = '',
  glowOnHover = true,
  ...props
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.015, y: -4, rotateX: 1, rotateY: -1 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className={`relative rounded-2xl transition-all duration-300 ${
        glowOnHover ? 'group hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:border-cyan-500/60 border border-slate-800 bg-slate-900/90 backdrop-blur-md overflow-hidden' : ''
      } ${className}`}
      {...props}
    >
      {glowOnHover && (
        <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/25 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
