import React from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverGlow = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-6 transition-all duration-300 relative overflow-hidden',
        hoverGlow && 'card-glow-hover',
        className
      )}
      {...props}
    >
      {/* Subtle top border illumination */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};
