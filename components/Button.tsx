import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyle = "font-serif tracking-widest uppercase text-sm px-6 py-3 transition-all duration-300 ease-in-out border";
  
  const variants = {
    primary: "bg-tropical-teal text-white border-tropical-teal hover:bg-white hover:text-tropical-teal",
    secondary: "bg-terracotta text-white border-terracotta hover:bg-white hover:text-terracotta",
    outline: "bg-transparent text-dark-wood border-dark-wood hover:bg-dark-wood hover:text-vintage-paper"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};