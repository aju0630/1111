import React from 'react';
import { useGameFlow } from '../contexts/GameFlowContext';
import TerminalWindow from '../components/common/TerminalWindow';
import PixelButton from '../components/common/PixelButton';

const ResultPage: React.FC = () => {
  const { navigateTo, gameResult } = useGameFlow();

  // 如果没有游戏结果，显示默认内容
  if (!gameResult) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#21174B] text-[#EBA4D2] font-[Rajdhani]">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-8">SYSTEM ERROR</h1>
          <p className="text-xl mb-8">NO GAME DATA FOUND</p>
          <PixelButton
            onClick={() => navigateTo('start')}
            variant="primary"
          >
            [ 返回主菜单 ]
          </PixelButton>
        </div>
      </div>
    );
  }

  // 胜利状态的徽章和描述
  const getVictoryContent = () => {
    switch (gameResult.victoryState) {
      case 'survived':
        return {
          badge: '🏆',
          title: '生存专家',
          description: '你成功生存了 3 天以上，展现了出色的编程耐力！'
        };
      case 'master':
        return {
          badge: '👑',
          title: '代码大师',
          description: '你的得分超过了 250 分，证明了你的编程技能已经达到了大师级别！'
        };
      case 'perfectionist':
        return {
          badge: '🌟',
          title: '完美主义者',
          description: '你连续完成了 5 次挑战且无任何错误，展现了完美的编程能力！'
        };
      default:
        return {
          badge: '🎉',
          title: '恭喜通关！',
          description: '你成功完成了所有挑战，成为了编程大师！'
        };
    }
  };

  // 失败状态的内容
  const getFailureContent = () => {
    return {
      badge: '💀',
      title: '系统崩溃',
      description: '你的精神已经彻底崩溃，无法继续编程。'
    };
  };

  const content = gameResult.isVictory ? getVictoryContent() : getFailureContent();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#21174B] text-[#EBA4D2] font-[Rajdhani]">
      <TerminalWindow
        title={gameResult.isVictory ? '通关结算' : '系统崩溃'}
        className="max-w-2xl w-full mx-4"
      >
        <div className="text-center mb-8">
          <div className="text-8xl mb-4 animate-pulse">{content.badge}</div>
          <h2 className="text-3xl font-bold mb-2">{content.title}</h2>
          <p className="text-lg opacity-80">{content.description}</p>
        </div>

        <div className="bg-[#0A0A14] p-4 mb-8 border border-[#CC54D0] rounded">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>生存天数：</span>
              <span className="text-[#F7D967]">{gameResult.days} 天</span>
            </div>
            <div className="flex justify-between">
              <span>最终得分：</span>
              <span className="text-[#F7D967]">{gameResult.score} 分</span>
            </div>
            <div className="flex justify-between">
              <span>通关状态：</span>
              <span className={gameResult.isVictory ? 'text-[#6AAFF2]' : 'text-[#CC54D0]'}>
                {gameResult.isVictory ? '成功' : '失败'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <PixelButton
            onClick={() => navigateTo('start')}
            variant="primary"
            className="w-full sm:w-auto"
          >
            [ 返回主菜单 ]
          </PixelButton>
          <PixelButton
            onClick={() => navigateTo('gallery')}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            [ 查看档案 ]
          </PixelButton>
        </div>
      </TerminalWindow>
    </div>
  );
};

export default ResultPage;