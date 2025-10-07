import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface SmoothLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  exactMatch?: boolean;
}

export const SmoothLink: React.FC<SmoothLinkProps> = ({
  to,
  children,
  className,
  activeClassName = 'active',
  exactMatch = false
}) => {
  const location = useLocation();
  const isActive = exactMatch 
    ? location.pathname === to 
    : location.pathname.startsWith(to);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
      className="inline-block"
    >
      <Link
        to={to}
        className={cn(
          'inline-flex items-center gap-2 transition-all duration-150',
          'zero-latency-button focus-instant',
          'hover:text-primary',
          isActive && activeClassName,
          className
        )}
      >
        {children}
      </Link>
    </motion.div>
  );
};