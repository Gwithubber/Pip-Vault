import React from 'react';

interface StarBorderProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
  speed?: 'slow' | 'medium' | 'fast';
}

export default function StarBorder({ 
  children, 
  className = '', 
  intensity = 'medium',
  speed = 'medium'
}: StarBorderProps) {
  const getStarCount = () => {
    switch (intensity) {
      case 'low': return 8;
      case 'medium': return 12;
      case 'high': return 16;
      default: return 12;
    }
  };

  const getAnimationDuration = () => {
    switch (speed) {
      case 'slow': return '8s';
      case 'medium': return '6s';
      case 'fast': return '4s';
      default: return '6s';
    }
  };

  const starCount = getStarCount();
  const animationDuration = getAnimationDuration();

  return (
    <div className={`relative ${className}`}>
      {/* Star border container */}
      <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
        {Array.from({ length: starCount }).map((_, index) => {
          const angle = (360 / starCount) * index;
          const delay = (index / starCount) * parseFloat(animationDuration);
          
          return (
            <div
              key={index}
              className="absolute w-1 h-1 bg-green-400 rounded-full star-glow"
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: '0 0',
                transform: `rotate(${angle}deg) translateX(calc(min(50vw, 50vh) * 0.15))`,
                animation: `star-orbit ${animationDuration} linear infinite`,
                animationDelay: `${delay}s`,
              }}
            >
              {/* Star shape */}
              <div className="relative">
                <div className="absolute inset-0 bg-green-400 rounded-full animate-pulse" />
                <div className="absolute -inset-0.5 bg-green-500/50 rounded-full blur-sm" />
              </div>
            </div>
          );
        })}
        
        {/* Corner stars */}
        <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-green-400 rounded-full star-glow animate-twinkle" />
        <div className="absolute top-2 right-2 w-1 h-1 bg-green-300 rounded-full star-glow animate-twinkle" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-2 left-2 w-1 h-1 bg-green-500 rounded-full star-glow animate-twinkle" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-green-400 rounded-full star-glow animate-twinkle" style={{ animationDelay: '0.5s' }} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}