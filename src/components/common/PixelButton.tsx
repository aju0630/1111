import React from 'react';

interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  'data-testid'?: string;
}

const PixelButton: React.FC<PixelButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = '',
  variant = 'primary',
  'data-testid': dataTestId,
}) => {
  // 按钮样式变体 - 赛博朋克风格
  const variantStyles = {
    primary: 'bg-[#6AAFF2] text-black hover:bg-[#EBA4D2] disabled:bg-[#4A42AE]',
    secondary: 'bg-[#CC54D0] text-black hover:bg-[#EBA4D2] disabled:bg-[#4A42AE]',
    danger: 'bg-[#F7D967] text-black hover:bg-[#EBA4D2] disabled:bg-[#4A42AE]',
    success: 'bg-[#6AAFF2] text-black hover:bg-[#EBA4D2] disabled:bg-[#4A42AE]',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative inline-block px-4 py-2 font-[Orbitron] text-sm font-bold uppercase
        border-2 border-[#CC54D0] shadow-[4px_4px_0px_0px_rgba(204,84,208,1)]
        transition-all duration-100
        ${variantStyles[variant]}
        ${disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}
        ${!disabled && 'hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(204,84,208,1)]'}
        ${!disabled && 'active:translate-x-[4px] active:translate-y-[4px] active:shadow-none'}
        ${!disabled && 'hover:shadow-[0_0_20px_rgba(235,164,210,0.9)]'}
        ${className}
      `}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
};

export default PixelButton;
