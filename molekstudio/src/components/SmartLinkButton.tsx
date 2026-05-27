import React from 'react';

interface SmartLinkButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  smartLinkUrl?: string;
}

export const SmartLinkButton: React.FC<SmartLinkButtonProps> = ({ 
  onClick, 
  children, 
  className = '', 
  smartLinkUrl = 'https://example.com/smartlink' // Replace with real Monetag SmartLink
}) => {
  const handleClick = (e: React.MouseEvent) => {
    // Open smart link in new tab
    window.open(smartLinkUrl, '_blank', 'noopener,noreferrer');
    
    // Execute primary function
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`relative px-8 py-4 font-black uppercase tracking-widest text-white bg-brand-navy rounded-2xl hover:bg-brand-red transition-all shadow-xl shadow-brand-navy/30 active:scale-95 italic ${className}`}
    >
      {children}
    </button>
  );
};
