import React from 'react';
import { useGameFlow } from '../contexts/GameFlowContext';
import TerminalWindow from '../components/common/TerminalWindow';
import PixelButton from '../components/common/PixelButton';

// 结局类型定义
type EndingType = 'survived' | 'master' | 'perfectionist' | 'failed';

// 结局数据
interface Ending {
  type: EndingType;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

const GalleryPage: React.FC = () => {
  const { navigateTo } = useGameFlow();

  // 模拟结局数据
  const endings: Ending[] = [
    {
      type: 'survived',
      title: '生存专家',
      description: '成功生存了 3 天以上，展现了出色的编程耐力！',
      icon: '🏆',
      unlocked: true
    },
    {
      type: 'master',
      title: '代码大师',
      description: '得分超过了 250 分，证明了编程技能已经达到了大师级别！',
      icon: '👑',
      unlocked: false
    },
    {
      type: 'perfectionist',
      title: '完美主义者',
      description: '连续完成了 5 次挑战且无任何错误，展现了完美的编程能力！',
      icon: '🌟',
      unlocked: false
    },
    {
      type: 'failed',
      title: '系统崩溃',
      description: '精神彻底崩溃，无法继续编程。',
      icon: '💀',
      unlocked: true
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#21174B] text-[#EBA4D2] font-[Rajdhani]">
      <TerminalWindow
        title="数字档案室"
        className="max-w-4xl w-full mx-4"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">结局画廊</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {endings.map((ending, index) => (
            <div
              key={index}
              className={`bg-[#0A0A14] p-4 border rounded transition-all ${
                ending.unlocked ? 'border-[#CC54D0] hover:border-[#6AAFF2]' : 'border-[#4A42AE] opacity-50'
              }`}
            >
              <div className="flex items-center mb-4">
                <div className="text-4xl mr-4">{ending.unlocked ? ending.icon : '?'}</div>
                <div>
                  <h3 className={`text-xl font-bold mb-1 ${!ending.unlocked ? 'text-[#4A42AE]' : ''}`}>
                    {ending.title}
                  </h3>
                  <div className="text-sm opacity-70">
                    {ending.unlocked ? '已解锁' : '未解锁'}
                  </div>
                </div>
              </div>
              <p className={`text-sm ${!ending.unlocked ? 'text-[#4A42AE]' : ''}`}>
                {ending.unlocked ? ending.description : '???'}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <PixelButton
            onClick={() => navigateTo('start')}
            variant="primary"
          >
            [ 返回主菜单 ]
          </PixelButton>
        </div>
      </TerminalWindow>
    </div>
  );
};

export default GalleryPage;