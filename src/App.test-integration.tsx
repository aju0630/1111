import React, { useEffect, useRef } from 'react';
import { useGameState } from './hooks/useGameState';
import ChallengeRenderer from './components/ChallengeRenderer';
import GameLayout from './components/GameLayout';

const AppTestIntegration: React.FC = () => {
  const {
    currentSnippet,
    userInput,
    timeLeft,
    sanity,
    day,
    isActive,
    activeEvent,
    score,
    displayedCode,
    victoryState,
    loadNewSnippet,
    startGame,
    resetGame,
    handleInputChange,
    handleEventChoice,
    handleSubmit
  } = useGameState();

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
    <GameLayout
      gameState={{
        currentSnippet,
        userInput,
        timeLeft,
        sanity,
        day,
        isActive,
        displayedCode,
        score
      }}
      victoryState={victoryState}
      resetGame={resetGame}
    >
      {/* Challenge Renderer */}
      <div className="mb-8">
        {currentSnippet ? (
          <ChallengeRenderer
            snippet={currentSnippet}
            userInput={userInput}
            onInputChange={handleInputChange}
          />
        ) : (
          <div className="text-center py-8 text-gray-400">
            加载代码片段中...
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={handleStartGame}
          disabled={isActive}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
        >
          开始游戏
        </button>
        <button
          onClick={handleSubmit}
          disabled={!isActive || !currentSnippet}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
        >
          提交代码
        </button>
        <button
          onClick={resetGame}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-colors"
        >
          重置游戏
        </button>
        <button
          onClick={() => loadNewSnippet()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
        >
          加载新片段
        </button>
      </div>

      {/* Debug Info */}
      <div className="mt-8 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">调试信息</h3>
        <div className="text-sm text-gray-300 space-y-1">
          <div>游戏状态 (isActive): {isActive ? '✓ 激活' : '✗ 未激活'}</div>
          <div>当前片段: {currentSnippet ? currentSnippet.name : '无'}</div>
          <div>挑战类型: {currentSnippet ? currentSnippet.challengeType : '无'}</div>
          <div>用户输入长度: {userInput.length}</div>
          <div>代码长度: {currentSnippet ? (
            currentSnippet.challengeType === 'DEBUG' ? currentSnippet.correctCode.length :
            currentSnippet.challengeType === 'POLLUTION' ? currentSnippet.correctCode.length :
            currentSnippet.challengeType === 'COMPLETE' ? currentSnippet.completeCode.length :
            currentSnippet.challengeType === 'PREDICT' ? currentSnippet.code.length : 0
          ) : 0}</div>
          <div>完成度: {currentSnippet ? (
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
                  .replace(/\s+/g, ' ') // 将所有空白字符（包括换行、制表符、空格）替换为单个空格
                  .replace(/;\s*}/g, ';}') // 去除分号后的多余空格
                  .replace(/\s*;\s*/g, ';') // 统一分号格式
                  .replace(/\s*{\s*/g, '{') // 统一大括号格式
                  .replace(/\s*}\s*/g, '}') // 统一大括号格式
                  .replace(/\s*\(\s*/g, '(') // 统一括号格式
                  .replace(/\s*\)\s*/g, ')') // 统一括号格式
                  .toLowerCase(); // 忽略大小写
              };
              const normalizedUserInput = normalizeText(userInput);
              const normalizedTargetCode = normalizeText(getTargetCode());

              const targetLength = normalizedTargetCode.length;
              let matchedLength = 0;

              // 计算匹配长度
              while (matchedLength < normalizedUserInput.length && matchedLength < targetLength) {
                if (normalizedUserInput[matchedLength] === normalizedTargetCode[matchedLength]) {
                  matchedLength++;
                } else {
                  break;
                }
              }

              return Math.min(100, Math.round((matchedLength / targetLength) * 100));
            })()
          ) : 0}%</div>
        </div>
      </div>

      {/* Random Event Modal */}
      {activeEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-white mb-4">{activeEvent.title}</h2>
            <p className="text-gray-300 mb-6">{activeEvent.description}</p>
            <div className="space-y-3">
              {activeEvent.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => handleEventChoice(index)}
                  className="w-full px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors text-left"
                >
                  <div className="text-white">{choice.text}</div>
                  <div className="mt-1 text-sm text-gray-400">
                    {choice.effect.sanity && `SAN: ${choice.effect.sanity > 0 ? '+' : ''}${choice.effect.sanity}`}
                    {choice.effect.score && ` | 得分: ${choice.effect.score > 0 ? '+' : ''}${choice.effect.score}`}
                    {choice.effect.timeBonus && ` | 时间: ${choice.effect.timeBonus > 0 ? '+' : ''}${choice.effect.timeBonus}s`}
                    {choice.effect.penalty && ` | 惩罚: ${choice.effect.penalty > 0 ? '+' : ''}${choice.effect.penalty}`}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </GameLayout>
  );
};

export default AppTestIntegration;
