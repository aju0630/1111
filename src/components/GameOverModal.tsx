import React from 'react';
import PixelButton from './common/PixelButton';

interface GameOverModalProps {
  isOpen: boolean;
  reason: 'sanity' | 'time' | 'success';
  score: number;
  days: number;
  victoryState: null | 'survived' | 'master' | 'perfectionist';
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  reason,
  score,
  days,
  victoryState,
  onRestart,
}) => {
  if (!isOpen) return null;

  // 根据结束原因和胜利状态获取标题和描述
  const getModalContent = () => {
    if (reason === 'success' && victoryState) {
      switch (victoryState) {
        case 'survived':
          return {
            title: '🏆 生存专家',
            description: '你成功生存了 3 天以上，展现了出色的编程耐力！',
            color: 'text-[#6AAFF2]',
            badge: '🏆 生存专家',
          };
        case 'master':
          return {
            title: '👑 代码大师',
            description: '你的得分超过了 250 分，证明了你的编程技能已经达到了大师级别！',
            color: 'text-[#CC54D0]',
            badge: '👑 代码大师',
          };
        case 'perfectionist':
          return {
            title: '🌟 完美主义者',
            description: '你连续完成了 5 次挑战且无任何错误，展现了完美的编程能力！',
            color: 'text-[#F7D967]',
            badge: '🌟 完美主义者',
          };
      }
    }

    switch (reason) {
      case 'sanity':
        return {
          title: '💀 理智崩溃',
          description: '你的精神已经彻底崩溃，无法继续编程。',
          color: 'text-[#CC54D0]',
          badge: null,
        };
      case 'time':
        return {
          title: '⏰ 挑战超时',
          description: '时间耗尽，任务未能及时完成。',
          color: 'text-[#F7D967]',
          badge: null,
        };
      case 'success':
        return {
          title: '🎉 恭喜通关！',
          description: '你成功完成了所有挑战，成为了编程大师！',
          color: 'text-[#6AAFF2]',
          badge: null,
        };
      default:
        return {
          title: '游戏结束',
          description: '游戏已结束。',
          color: 'text-[#EBA4D2]',
          badge: null,
        };
    }
  };

  const { title, description, color, badge } = getModalContent();

  return (
    <div className="fixed inset-0 bg-[#21174B] bg-opacity-80 flex items-center justify-center z-50 font-[Rajdhani]">
      <div className="bg-[#0A0A14] border-4 border-[#CC54D0] rounded-lg p-8 max-w-md w-full mx-4 shadow-[0_0_30px_rgba(204,84,208,0.5)]">
        {/* 标题 */}
        <h2 className={`text-3xl font-bold mb-4 text-center ${color} neon-glow`}>
          {title}
        </h2>

        {/* 徽章 */}
        {badge && (
          <div className={`text-4xl mb-4 text-center ${color} animate-pulse`}>
            {badge}
          </div>
        )}

        {/* 描述 */}
        <p className="text-[#EBA4D2] text-center mb-8 text-sm leading-relaxed">
          {description}
        </p>

        {/* 统计信息 */}
        <div className="bg-[#4A42AE] bg-opacity-50 rounded-lg p-4 mb-8">
          <h3 className="text-lg font-semibold text-[#EBA4D2] mb-2 text-center">
            游戏统计
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#EBA4D2]">
              <span>生存天数：</span>
              <span className="text-[#F7D967]">{days}</span>
            </div>
            <div className="flex justify-between text-[#EBA4D2]">
              <span>最终得分：</span>
              <span className="text-[#F7D967]">{score}</span>
            </div>
          </div>
        </div>

        {/* 重新开始按钮 */}
        <div className="flex justify-center">
          <PixelButton
            onClick={onRestart}
            variant="primary"
            className="text-lg px-8 py-4"
          >
            重新开始
          </PixelButton>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
