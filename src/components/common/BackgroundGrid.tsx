import React from 'react';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cyber Grid pattern */}
      <div className="absolute inset-0 cyber-grid opacity-60 dark:opacity-40" />

      {/* Ambient Gradient Glow Orbs */}
      <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-cyanAccent/10 dark:bg-cyanAccent/15 rounded-full blur-[140px] pointer-events-none animate-pulseGlow" />
      <div className="absolute top-[40%] -right-[15%] w-[600px] h-[600px] bg-violetAccent/10 dark:bg-violetAccent/15 rounded-full blur-[160px] pointer-events-none animate-pulseGlow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[10%] left-[20%] w-[450px] h-[450px] bg-emeraldAccent/5 dark:bg-emeraldAccent/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Top subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/50 dark:via-background-dark/50 to-background-light dark:to-background-dark" />
    </div>
  );
};
