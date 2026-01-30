import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { CodeSnippet } from '../types/game';

interface TypeChallengeProps {
  codeSnippet: CodeSnippet;
  onComplete: (accuracy: number, wpm: number, timeTaken: number) => void;
  onTimeUp: () => void;
  timeLeft: number;
  isActive: boolean;
  onStartGame: () => void;
}

const TypeChallenge: React.FC<TypeChallengeProps> = ({
  codeSnippet,
  onComplete,
  onTimeUp,
  timeLeft,
  isActive,
  onStartGame
}) => {
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [errors, setErrors] = useState<Set<number>>(new Set());
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  // Handle time up
  useEffect(() => {
    if (timeLeft === 0 && !isActive) {
      onTimeUp();
    }
  }, [timeLeft, isActive, onTimeUp]);

  // 获取目标代码（用于比对）
  const getTargetCode = (snippet: CodeSnippet): string => {
    switch (snippet.challengeType) {
      case 'DEBUG':
        return snippet.correctCode;
      case 'POLLUTION':
        return snippet.correctCode;
      case 'COMPLETE':
        return snippet.completeCode;
      case 'PREDICT':
        return snippet.expectedOutput;
      default:
        return '';
    }
  };

  // 获取显示代码（用于界面展示）
  const getDisplayCode = (snippet: CodeSnippet): string => {
    switch (snippet.challengeType) {
      case 'DEBUG':
        return snippet.buggyCode;
      case 'POLLUTION':
        return snippet.pollutedCode || snippet.correctCode;
      case 'COMPLETE':
        return snippet.initialCode;
      case 'PREDICT':
        return snippet.code;
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const input = e.target.value;
    const targetCode = getTargetCode(codeSnippet);

    // Don't allow input beyond the code length
    if (input.length > targetCode.length) return;

    setUserInput(input);

    // Start game on first character
    if (input.length === 1 && !isActive) {
      setStartTime(Date.now());
      onStartGame();
    }

    // Check for errors
    const newErrors = new Set<number>();
    for (let i = 0; i < input.length; i++) {
      if (input[i] !== targetCode[i]) {
        newErrors.add(i);
      }
    }
    setErrors(newErrors);

    // Check if completed
    if (input.length === targetCode.length && newErrors.size === 0) {
      const endTime = Date.now();
      const timeTaken = startTime ? (endTime - startTime) / 1000 : 0;
      const accuracy = 100; // Perfect accuracy since no errors
      const wpm = calculateWPM(input.length, timeTaken);
      onComplete(accuracy, wpm, timeTaken);
    }
  };

  // Calculate WPM (Words Per Minute)
  const calculateWPM = (charsTyped: number, timeInSeconds: number) => {
    if (timeInSeconds === 0) return 0;
    const words = charsTyped / 5; // Standard: 5 characters = 1 word
    const minutes = timeInSeconds / 60;
    return Math.round(words / minutes);
  };

  // Calculate accuracy
  const calculateAccuracy = useCallback(() => {
    if (userInput.length === 0) return 100;
    const correctChars = userInput.length - errors.size;
    return Math.round((correctChars / userInput.length) * 100);
  }, [userInput, errors]);

  // Get character class for styling
  const getCharClass = (index: number) => {
    if (index >= userInput.length) return 'text-[#4A42AE]';
    if (errors.has(index)) return 'text-[#CC54D0] bg-[#CC54D0] bg-opacity-20';
    return 'text-[#6AAFF2] bg-[#6AAFF2] bg-opacity-20';
  };

  // Progress percentage
  const targetCode = getTargetCode(codeSnippet);
  const displayCode = getDisplayCode(codeSnippet);
  const progress = (userInput.length / targetCode.length) * 100;

  // Auto-focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header with difficulty and accuracy */}
      <div className="flex justify-between items-center">
        <div className="text-[#EBA4D2]">
          难度: <span className={`font-semibold ${
            codeSnippet.difficulty === 'easy' ? 'text-[#6AAFF2]' :
            codeSnippet.difficulty === 'medium' ? 'text-[#CC54D0]' :
            'text-[#F7D967]'
          }`}>
            {codeSnippet.difficulty === 'easy' ? '简单' :
             codeSnippet.difficulty === 'medium' ? '中等' : '困难'}
          </span>
        </div>
        <div className="text-[#EBA4D2]">
          准确率: <span className="font-semibold text-[#6AAFF2]">{calculateAccuracy()}%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-[#4A42AE] rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#6AAFF2] to-[#CC54D0] transition-all duration-300 relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          {/* 发光效果 */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.3),transparent,rgba(255,255,255,0.3))] bg-[length:20px_100%] animate-[scan_2s_linear_infinite]" />
        </div>
      </div>
      <div className="text-center text-sm text-[#EBA4D2]">
        {userInput.length} / {targetCode.length} 字符
      </div>

      {/* Target Code Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-[#EBA4D2]">🎯 目标代码</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-[#6AAFF2] to-transparent"></div>
        </div>
        <div className="bg-[#0A0A14] rounded-xl p-6 border-4 border-[#CC54D0] shadow-lg shadow-[#CC54D0]/30 hover:shadow-[#CC54D0]/50 transition-shadow">
          <pre className="font-mono text-sm leading-relaxed overflow-x-auto text-[#EBA4D2]">
            <code>
              {displayCode.split('').map((char: string, index: number) => (
                <span
                  key={index}
                  className={getCharClass(index)}
                >
                  {char === ' ' ? '·' : char}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>

      {/* Player Input Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-[#EBA4D2]">⌨️ 你的输入</h3>
          <div className="flex-1 h-px bg-gradient-to-r from-[#CC54D0] to-transparent"></div>
        </div>
        <div className="space-y-2">
          <textarea
            ref={textareaRef}
            value={userInput}
            onChange={handleInputChange}
            className="w-full h-40 bg-[#0A0A14] text-[#EBA4D2] font-mono text-sm p-4 rounded-lg border-4 border-[#CC54D0] focus:border-[#6AAFF2] focus:outline-none resize-none transition-colors focus:shadow-[0_0_20px_rgba(106,175,242,0.7)]"
            placeholder="请在此处严格对照上方的目标代码进行输入..."
            disabled={!isActive && userInput.length > 0}
          />
          <div className="text-xs text-[#EBA4D2]">
            💡 提示：仔细输入每个字符，蓝色表示正确，品红表示错误
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-[#4A42AE] bg-opacity-50 rounded-lg p-3">
          <div className="text-[#EBA4D2] text-sm">WPM</div>
          <div className="text-xl font-bold text-[#F7D967]">
            {calculateWPM(userInput.length, startTime ? (Date.now() - startTime) / 1000 : 0)}
          </div>
        </div>
        <div className="bg-[#4A42AE] bg-opacity-50 rounded-lg p-3">
          <div className="text-[#EBA4D2] text-sm">错误</div>
          <div className="text-xl font-bold text-[#CC54D0]">{errors.size}</div>
        </div>
        <div className="bg-[#4A42AE] bg-opacity-50 rounded-lg p-3">
          <div className="text-[#EBA4D2] text-sm">进度</div>
          <div className="text-xl font-bold text-[#6AAFF2]">
            {Math.round(progress)}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypeChallenge;