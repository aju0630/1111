import React, { useEffect, useState } from 'react';
import { useGameFlow } from '../contexts/GameFlowContext';
import TerminalWindow from '../components/common/TerminalWindow';

const PlotPage: React.FC = () => {
  const { navigateTo } = useGameFlow();
  const [displayedText, setDisplayedText] = useState('');

  // 剧情文本
  const fullText = "年份 2077。你的意识被上传至‘赛博深井’——一个由遗留代码构成的数字地狱。你的任务：在系统将你的人格数据彻底腐蚀（SAN值归零）前，修复足够的代码漏洞，寻找逃生路径… 按任意键继续。";

  useEffect(() => {
    // 打字机效果
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(prev => prev + fullText[index]);
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // 点击页面或按任意键跳转
    const handleInteraction = () => {
      navigateTo('main');
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, [navigateTo]);

  return (
    <div data-testid="plot-page" className="min-h-screen flex items-center justify-center bg-[#21174B] text-[#EBA4D2] font-[Rajdhani] relative overflow-hidden">
      {/* CRT显示器效果 */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,75,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(204,84,208,0.06),rgba(106,175,242,0.02),rgba(247,217,103,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#21174B] opacity-50" />

      <TerminalWindow
        title="系统日志"
        className="max-w-2xl w-full mx-4 relative z-10"
      >
        <div className="bg-[#0A0A14] p-4 border border-[#CC54D0] rounded mb-8 h-64 overflow-y-auto">
          <p className="text-sm leading-relaxed">{displayedText}</p>
          {displayedText.length < fullText.length && (
            <span className="inline-block w-2 h-4 bg-[#6AAFF2] animate-pulse ml-1"></span>
          )}
        </div>

        <div className="text-center text-sm opacity-80">
          {displayedText.length === fullText.length && (
            <p>按任意键或点击屏幕继续...</p>
          )}
        </div>
      </TerminalWindow>
    </div>
  );
};

export default PlotPage;