import React from 'react';

interface TerminalWindowProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  title,
  className = '',
}) => {
  return (
    <div className={`
      relative bg-[#0A0A14] border-4 border-[#CC54D0]
      shadow-[0_0_20px_rgba(204,84,208,0.5)]
      ${className}
    `}>
      {/* 装饰角 */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#CC54D0]" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#CC54D0]" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#CC54D0]" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#CC54D0]" />

      {/* 标题栏 */}
      {title && (
        <div className="bg-[#6AAFF2] text-black px-4 py-2 font-bold font-[Orbitron] text-sm">
          {title}
        </div>
      )}

      {/* 内容区域 */}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export default TerminalWindow;
