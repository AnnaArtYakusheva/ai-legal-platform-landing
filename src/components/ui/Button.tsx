import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  asChild?: boolean;
  className?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none hover:opacity-90';
  
  const variants = {
    primary: 'bg-[#ff3c31] text-white focus:ring-[#ff3c31]',
    secondary: 'bg-[#CFE2F3] text-[#142F65] focus:ring-[#142F65]',
    outline: 'border border-[#142F65]/20 text-[#142F65] hover:bg-[#F8FAFC] focus:ring-[#142F65]',
    ghost: 'text-[#142F65] hover:bg-[#F8FAFC] focus:ring-[#142F65]',
  };
  
  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
