import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SmoothLoadingProps {
  isLoading: boolean;
  children: React.ReactNode;
  loadingContent?: React.ReactNode;
  delay?: number;
}

export const SmoothLoading: React.FC<SmoothLoadingProps> = ({
  isLoading,
  children,
  loadingContent,
  delay = 0
}) => {
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => setShowLoading(true), delay);
      return () => clearTimeout(timer);
    } else {
      setShowLoading(false);
    }
  }, [isLoading, delay]);

  const defaultLoadingContent = (
    <div className="flex items-center justify-center py-8">
      <motion.div
        className="flex space-x-1"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-primary rounded-full"
            variants={{
              hidden: { y: 0, opacity: 0.3 },
              visible: {
                y: [-10, 0],
                opacity: [0.3, 1, 0.3],
                transition: {
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }
            }}
          />
        ))}
      </motion.div>
    </div>
  );

  return (
    <AnimatePresence mode="wait">
      {showLoading ? (
        <motion.div
          key="loading"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="transform-gpu"
        >
          {loadingContent || defaultLoadingContent}
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="transform-gpu"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface SmoothSkeletonProps {
  className?: string;
  lines?: number;
}

export const SmoothSkeleton: React.FC<SmoothSkeletonProps> = ({
  className = '',
  lines = 3
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          className="h-4 bg-muted rounded animate-pulse"
          style={{ width: `${100 - (i * 10)}%` }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
        />
      ))}
    </div>
  );
};