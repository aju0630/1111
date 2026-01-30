import React from 'react';

interface StatusBarProps {
  sanity: number;
  day: number;
  score: number;
  consecutivePerfectCount: number;
  timeLeft?: number;
}

const StatusBar: React.FC<StatusBarProps> = ({
  sanity,
  day,
  score,
  consecutivePerfectCount,
  timeLeft,
}) => {
  // 计算SAN值颜色 - 赛博朋克风格
  const getSanityColor = () => {
    if (sanity >= 70) return 'text-[#6AAFF2]';
    if (sanity >= 40) return 'text-[#CC54D0]';
    return 'text-[#F7D967] animate-shake';
  };

  const getSanityBgColor = () => {
    if (sanity >= 70) return 'bg-[#6AAFF2]';
    if (sanity >= 40) return 'bg-[#CC54D0]';
    return 'bg-[#F7D967]';
  };

  return (
    <div data-testid="status-display" className="bg-[#0A0A14] border-4 border-[#CC54D0] p-4 font-[Orbitron]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* SAN值 */}
        <div className="text-center">
          <div className="text-sm text-[#EBA4D2] mb-1">SAN值</div>
          <div className={`text-2xl font-bold ${getSanityColor()}`}>
            {sanity}%
          </div>
          {/* 霓虹灯管效果的SAN值条 */}
          <div className="mt-2 neon-tube">
            <div className="neon-tube__glass">
              <div className="neon-tube__core">
                <div
                  className={`neon-tube__fill ${getSanityBgColor()}`}
                  style={{ width: `${sanity}%` }}
                ></div>
              </div>
            </div>
            <div className="neon-tube__glow"></div>
          </div>
        </div>

        {/* 生存天数 */}
        <div className="text-center">
          <div className="text-sm text-[#EBA4D2] mb-1">生存天数</div>
          <div className="text-2xl font-bold text-[#6AAFF2]">
            第 {day} 天
          </div>
        </div>

        {/* 得分 */}
        <div className="text-center">
          <div className="text-sm text-[#EBA4D2] mb-1">得分</div>
          <div className="text-2xl font-bold text-[#CC54D0]">
            {score.toLocaleString()}
          </div>
        </div>

        {/* 连续正确 */}
        <div className="text-center">
          <div className="text-sm text-[#EBA4D2] mb-1">连续正确</div>
          <div className={`text-2xl font-bold ${consecutivePerfectCount > 0 ? 'text-[#F7D967]' : 'text-[#4A42AE]'}`}>
            {consecutivePerfectCount > 0 ? `${consecutivePerfectCount}x` : '-' }
          </div>
        </div>
      </div>

      {/* 时间显示（可选） */}
      {timeLeft !== undefined && (
        <div className="mt-4 text-center">
          <div className="text-sm text-[#EBA4D2]">剩余时间</div>
          <div className="text-xl font-bold text-[#F7D967]">
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusBar;
