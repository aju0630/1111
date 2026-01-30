import React, { useEffect, useRef } from 'react';
import { useGameFlow } from '../contexts/GameFlowContext';
import PixelButton from '../components/common/PixelButton';
import { useSound } from '../hooks/useSound';

const StartPage: React.FC = () => {
  const { navigateTo } = useGameFlow();
  const { play } = useSound();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // 矩阵代码雨效果
    const matrix = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}';
    const matrixArray = matrix.split('');
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(33, 23, 75, 0.04)'; // 深靛蓝背景
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#6AAFF2'; // 亮青蓝文字
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    };

    const intervalId = setInterval(draw, 50);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-[Rajdhani]" style={{ backgroundColor: 'var(--bg-void)' }}>
      {/* 矩阵代码雨背景 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* 主内容 */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* 游戏标题 */}
        <h1 className="mb-12 text-center font-[var(--font-pixel)] font-bold">
          <span className="block text-4xl md:text-6xl animate-pulse" style={{ color: 'var(--neon-cyan)', textShadow: '0 0 10px var(--neon-cyan)' }}>
            程序员求生协议
          </span>
          <span className="mt-4 block text-sm md:text-base text-[#6AAFF2] opacity-80 animate-flicker">
            SYSTEM INITIALIZATION SEQUENCE
          </span>
        </h1>

        {/* 描述文本 */}
        <p className="mb-16 max-w-md text-center text-xs md:text-sm text-[#EBA4D2] leading-relaxed opacity-90">
          在数据流的海洋中保持理智
          <br />
          修复被污染的代码，抵抗错误的侵蚀
          <br />
          你的生存取决于你的编程技能
        </p>

        {/* 开始挑战按钮 */}
        <PixelButton
          onClick={() => {
            play('start');
            navigateTo('plot');
          }}
          variant="primary"
          className="text-lg px-8 py-4 font-[var(--font-pixel)] font-bold"
          data-testid="start-button"
        >
          <span className="flex items-center gap-2">
            <span className="text-xl animate-pulse">▸</span>
            开始挑战
            <span className="text-xl animate-pulse">◂</span>
          </span>
        </PixelButton>

        {/* 版本信息 */}
        <div className="mt-16 text-center text-xs text-[#4A42AE] opacity-70">
          <div>VERSION 1.0.0</div>
          <div className="mt-2 text-[10px]">
            SYSTEM STATUS: <span className="text-[#6AAFF2] animate-pulse">ONLINE</span>
          </div>
        </div>
      </div>

      {/* 样式 */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        @keyframes flicker {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes borderGlow {
          0%, 100% { box-shadow: 0 0 5px rgba(204, 84, 208, 0.5), 0 0 10px rgba(204, 84, 208, 0.3); }
          50% { box-shadow: 0 0 15px rgba(204, 84, 208, 0.7), 0 0 25px rgba(204, 84, 208, 0.5); }
        }

        @keyframes pixel-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default StartPage;