import React, { useEffect, useRef } from 'react';
import { useGameState } from '../hooks/useGameState';
import { useGameFlow } from '../contexts/GameFlowContext';
import ChallengeRenderer from '../components/ChallengeRenderer';
import StatusBar from '../components/common/StatusBar';
import TerminalWindow from '../components/common/TerminalWindow';
import PixelButton from '../components/common/PixelButton';

const MainGamePage: React.FC = () => {
  const {
    currentSnippet,
    userInput,
    sanity,
    day,
    isActive,
    activeEvent,
    score,
    loadNewSnippet,
    startGame,
    resetGame,
    handleInputChange,
    handleEventChoice,
    handleSubmit
  } = useGameState();
  const { navigateTo } = useGameFlow();

  const initRef = useRef(false);

  // Load initial snippet when component mounts
  useEffect(() => {
    if (!initRef.current && !currentSnippet) {
      initRef.current = true;
      loadNewSnippet();
    }
  }, [loadNewSnippet, currentSnippet]);

  // 包装 startGame 以处理未加载的情况
  const handleStartGame = () => {
    if (!currentSnippet) {
      loadNewSnippet();
    }
    startGame();
  };

  return (
    <div data-testid="main-game-page" className="cyber-container relative overflow-hidden">
      {/* CRT显示器效果 */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(33,23,75,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(204,84,208,0.06),rgba(106,175,242,0.02),rgba(247,217,103,0.06))] bg-[length:100%_2px,3px_100%] bg-repeat" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#21174B] opacity-50" />

      {/* 左侧状态面板 */}
      <div className="status-panel relative z-10">
        <TerminalWindow
          title="系统状态"
          className="h-full"
        >
          <StatusBar
            sanity={sanity}
            day={day}
            score={score}
            consecutivePerfectCount={0} // 需要从useGameState中获取
          />
        </TerminalWindow>
      </div>

      {/* 中央代码显示和输入区 */}
      <div className="code-terminal relative z-10">
        <TerminalWindow
          title="代码编辑器"
          className="h-full"
        >
          <div className="h-full overflow-y-auto">
            {currentSnippet ? (
              <ChallengeRenderer
                snippet={currentSnippet}
                userInput={userInput}
                onInputChange={handleInputChange}
              />
            ) : (
              <div className="text-center py-8 text-[#EBA4D2]">
                加载代码片段中...
              </div>
            )}
          </div>
        </TerminalWindow>
      </div>

      {/* 右侧系统日志区域 */}
      <div className="log-panel relative z-10">
        <TerminalWindow
          title="系统日志"
          className="h-full"
        >
          <div className="h-full overflow-y-auto space-y-4">
            <div className="text-sm opacity-80">
              游戏状态: {isActive ? '✓ 激活' : '✗ 未激活'}
            </div>

            {currentSnippet && (
              <div className="space-y-2">
                <div className="text-sm">
                  当前挑战: {currentSnippet.name}
                </div>
                <div className="text-sm">
                  挑战类型: {currentSnippet.challengeType}
                </div>
                <div className="text-sm">
                  完成度: {
                    (() => {
                      const getTargetCode = () => {
                        switch (currentSnippet.challengeType) {
                          case 'DEBUG':
                            return currentSnippet.correctCode;
                          case 'POLLUTION':
                            return currentSnippet.correctCode;
                          case 'COMPLETE':
                            return currentSnippet.completeCode;
                          case 'PREDICT':
                            return currentSnippet.code;
                          default:
                            return '';
                        }
                      };

                      const normalizeText = (text: string) => {
                        return text
                          .trim()
                          .replace(/\s+/g, ' ')
                          .replace(/;\s*}/g, ';}')
                          .replace(/\s*;\s*/g, ';')
                          .replace(/\s*{\s*/g, '{')
                          .replace(/\s*}\s*/g, '}')
                          .replace(/\s*\(\s*/g, '(')
                          .replace(/\s*\)\s*/g, ')')
                          .toLowerCase();
                      };
                      const normalizedUserInput = normalizeText(userInput);
                      const normalizedTargetCode = normalizeText(getTargetCode());

                      const targetLength = normalizedTargetCode.length;
                      let matchedLength = 0;

                      while (matchedLength < normalizedUserInput.length && matchedLength < targetLength) {
                        if (normalizedUserInput[matchedLength] === normalizedTargetCode[matchedLength]) {
                          matchedLength++;
                        } else {
                          break;
                        }
                      }

                      return Math.min(100, Math.round((matchedLength / targetLength) * 100));
                    })()
                  }%
                </div>
              </div>
            )}

            {/* 控制按钮 */}
            <div className="flex flex-col gap-2">
              <PixelButton
                onClick={handleStartGame}
                disabled={isActive}
                variant="success"
                className="w-full"
                data-testid="start-game-button"
              >
                开始游戏
              </PixelButton>
              <PixelButton
                onClick={handleSubmit}
                disabled={!isActive || !currentSnippet}
                variant="primary"
                className="w-full"
                data-testid="submit-button"
              >
                提交代码
              </PixelButton>
              <PixelButton
                onClick={resetGame}
                variant="danger"
                className="w-full"
                data-testid="reset-button"
              >
                重置游戏
              </PixelButton>
              <PixelButton
                onClick={() => loadNewSnippet()}
                variant="secondary"
                className="w-full"
                data-testid="load-new-button"
              >
                加载新片段
              </PixelButton>
              <PixelButton
                onClick={() => navigateTo('start')}
                variant="secondary"
                className="w-full"
                data-testid="back-to-menu-button"
              >
                返回主菜单
              </PixelButton>
            </div>
          </div>
        </TerminalWindow>
      </div>

      {/* 随机事件弹窗 */}
      {activeEvent && (
        <div className="fixed inset-0 bg-[#21174B] bg-opacity-70 flex items-center justify-center z-50">
          <TerminalWindow
            title={activeEvent.title}
            className="max-w-md w-full mx-4"
          >
            <p className="text-[#EBA4D2] mb-6">{activeEvent.description}</p>
            <div className="space-y-3">
              {activeEvent.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => handleEventChoice(index)}
                  className="w-full px-4 py-3 bg-[#4A42AE] hover:bg-[#CC54D0] rounded-lg font-semibold transition-colors text-left"
                >
                  <div className="text-white">{choice.text}</div>
                  <div className="mt-1 text-sm text-[#EBA4D2]">
                    {choice.effect.sanity && `SAN: ${choice.effect.sanity > 0 ? '+' : ''}${choice.effect.sanity}`}
                    {choice.effect.score && ` | 得分: ${choice.effect.score > 0 ? '+' : ''}${choice.effect.score}`}
                    {choice.effect.timeBonus && ` | 时间: ${choice.effect.timeBonus > 0 ? '+' : ''}${choice.effect.timeBonus}s`}
                    {choice.effect.penalty && ` | 惩罚: ${choice.effect.penalty > 0 ? '+' : ''}${choice.effect.penalty}`}
                  </div>
                </button>
              ))}
            </div>
          </TerminalWindow>
        </div>
      )}

      {/* 动画样式 */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px); }
          75% { transform: translateX(2px); }
        }

        .animate-shake {
          animation: shake 0.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default MainGamePage;