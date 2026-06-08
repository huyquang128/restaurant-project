import React from 'react';
import { THEME_COLORS } from './colors';

interface Props {
  children: React.ReactNode;
  variant: 'primary' | 'danger';
  onClick?: () => void;
}

export const MyButton = ({ children, variant, onClick }: Props) => {
  const bgColor = variant === 'primary' ? THEME_COLORS.primary : THEME_COLORS.danger;
  return (
    <button 
      onClick={onClick}
      style={{ backgroundColor: bgColor, color: 'white', padding: '10px 20px', border: 'none' }}
    >
      {children}
    </button>
  );
};