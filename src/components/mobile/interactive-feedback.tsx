import React, { useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface InteractiveFeedbackProps {
  children: React.ReactNode;
  className?: string;
  onTap?: () => void;
  hapticFeedback?: boolean;
  rippleEffect?: boolean;
  scaleOnPress?: boolean;
}

export const InteractiveFeedback: React.FC<InteractiveFeedbackProps> = ({
  children,
  className,
  onTap,
  hapticFeedback = true,
  rippleEffect = true,
  scaleOnPress = true
}) => {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleInteraction = useCallback((event: React.MouseEvent | React.TouchEvent) => {
    // Haptic feedback for mobile devices
    if (hapticFeedback && 'vibrate' in navigator) {
      navigator.vibrate(10); // Short vibration
    }

    // Ripple effect
    if (rippleEffect) {
      const rect = event.currentTarget.getBoundingClientRect();
      const clientX = 'touches' in event 
        ? event.touches[0]?.clientX || 0
        : event.clientX;
      const clientY = 'touches' in event 
        ? event.touches[0]?.clientY || 0
        : event.clientY;
      
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      
      const newRipple = {
        id: Date.now(),
        x,
        y
      };

      setRipples(prev => [...prev, newRipple]);

      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }

    onTap?.();
  }, [hapticFeedback, rippleEffect, onTap]);

  return (
    <motion.div
      className={cn(
        'relative overflow-hidden cursor-pointer',
        'mobile-touch gpu-accelerated',
        className
      )}
      whileTap={scaleOnPress ? { scale: 0.98 } : undefined}
      onTouchStart={handleInteraction}
      onClick={handleInteraction}
    >
      {children}
      
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full bg-white/20 pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
};