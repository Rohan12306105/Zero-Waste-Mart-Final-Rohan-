import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface InstantResponseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  rippleEffect?: boolean;
}

export const InstantResponseButton: React.FC<InstantResponseButtonProps> = ({
  children,
  className,
  onClick,
  variant = 'default',
  size = 'md',
  loading = false,
  rippleEffect = true,
  disabled,
  ...props
}) => {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [isPressed, setIsPressed] = useState(false);

  const handleInteraction = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    // Immediate visual feedback
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 100);

    // Haptic feedback for mobile
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }

    // Ripple effect
    if (rippleEffect && !disabled && !loading) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      const newRipple = {
        id: Date.now(),
        x,
        y
      };

      setRipples(prev => [...prev, newRipple]);

      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
      }, 600);
    }

    // Execute onClick immediately
    onClick?.(event);
  }, [onClick, rippleEffect, disabled, loading]);

  const baseClasses = cn(
    'relative overflow-hidden inline-flex items-center justify-center',
    'font-medium transition-all duration-100 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'transform-gpu active:scale-95',
    'touch-manipulation select-none',
    // Variant styles
    {
      'bg-primary text-primary-foreground shadow hover:bg-primary/90 focus-visible:ring-primary': 
        variant === 'primary',
      'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-secondary': 
        variant === 'secondary',
      'border border-input bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-accent': 
        variant === 'outline',
      'hover:bg-accent hover:text-accent-foreground focus-visible:ring-accent': 
        variant === 'ghost',
      'bg-background text-foreground shadow-sm border border-input hover:bg-accent hover:text-accent-foreground focus-visible:ring-accent': 
        variant === 'default',
    },
    // Size styles
    {
      'h-8 px-3 text-xs rounded-md': size === 'sm',
      'h-10 px-4 py-2 text-sm rounded-md': size === 'md',
      'h-12 px-8 text-base rounded-lg': size === 'lg',
    },
    // Pressed state
    isPressed && 'scale-95 brightness-95',
    className
  );

  return (
    <motion.button
      className={baseClasses}
      onMouseDown={(e) => handleInteraction(e as any)}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) {
          const event = {
            currentTarget: e.currentTarget,
            clientX: touch.clientX,
            clientY: touch.clientY
          } as any;
          handleInteraction(event);
        }
      }}
      disabled={disabled || loading}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.1 }}
      {...(props as any)}
    >
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      ))}
      
      {/* Loading spinner */}
      {loading && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-inherit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1 }}
        >
          <motion.div
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      )}
      
      <motion.span
        className={cn(
          'flex items-center gap-2 transition-opacity duration-100',
          loading && 'opacity-0'
        )}
        initial={false}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.1 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};