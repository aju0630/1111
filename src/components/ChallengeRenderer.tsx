import React, { useRef, useEffect } from 'react';
import type { CodeSnippet } from '../types/game';

interface ChallengeRendererProps {
  snippet: CodeSnippet;
  userInput: string;
  onInputChange: (text: string) => void;
}

const ChallengeRenderer: React.FC<ChallengeRendererProps> = ({
  snippet,
  userInput,
  onInputChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onInputChange(e.target.value);
  };

  return (
    <div data-testid="code-snippet-container" className="space-y-6">
      {/* Challenge Instruction */}
      <div className="challenge-instruction bg-[#F7D967] bg-opacity-10 border border-[#F7D967] rounded-lg p-4">
        <h3 className="text-lg font-bold text-[#F7D967]">
          {snippet.challengeType === 'DEBUG' && '🔍 任务：找出并修正下方代码中的 Bug。'}
          {snippet.challengeType === 'POLLUTION' && '⚠️ 注意：显示代码可能含有随机错误。请输出你认为正确的版本。'}
          {snippet.challengeType === 'COMPLETE' && '🧩 任务：根据下方的提示，补全完整的代码。'}
          {snippet.challengeType === 'PREDICT' && '🛠️ 任务：编写一段完整代码，使其运行后的输出结果等于“预期输出”。'}
        </h3>
      </div>

      {/* Challenge Description */}
      <div className="bg-[#4A42AE] bg-opacity-50 rounded-lg p-4">
        <h2 className="text-xl font-bold text-[#EBA4D2] mb-2">{snippet.name}</h2>
        <p className="text-[#EBA4D2]">
          {snippet.challengeType === 'DEBUG' && '找出并修正 Bug'}
          {snippet.challengeType === 'POLLUTION' && '代码被污染，请还原'}
          {snippet.challengeType === 'COMPLETE' && '根据提示补全代码'}
          {snippet.challengeType === 'PREDICT' && '编写代码，使其输出预期结果'}
        </p>
        {snippet.hint && (
          <p className="mt-2 text-sm text-[#6AAFF2]">💡 提示：{snippet.hint}</p>
        )}
      </div>

      {/* Challenge Content */}
      <div data-testid="code-snippet" className="bg-[#0A0A14] rounded-lg p-6 border border-[#CC54D0] relative overflow-hidden">
        {/* 故障艺术效果 */}
        {snippet.challengeType === 'POLLUTION' && (
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute inset-0 bg-[#CC54D0] animate-[glitch-1_0.3s_infinite]" />
            <div className="absolute inset-0 bg-[#6AAFF2] animate-[glitch-2_0.3s_infinite]" />
          </div>
        )}
        {snippet.challengeType === 'DEBUG' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#EBA4D2]">有问题的代码</h3>
            <pre className="font-mono text-sm text-[#EBA4D2] bg-[#4A42AE] bg-opacity-30 p-4 rounded-lg overflow-x-auto">
              <code>{snippet.buggyCode}</code>
            </pre>
          </div>
        )}

        {snippet.challengeType === 'POLLUTION' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#EBA4D2]">被污染的代码</h3>
            <pre className="font-mono text-sm text-[#EBA4D2] bg-[#4A42AE] bg-opacity-30 p-4 rounded-lg overflow-x-auto">
              <code>{snippet.pollutedCode || snippet.correctCode}</code>
            </pre>
          </div>
        )}

        {snippet.challengeType === 'COMPLETE' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#EBA4D2]">代码提示</h3>
            <pre className="font-mono text-sm text-[#EBA4D2] bg-[#4A42AE] bg-opacity-30 p-4 rounded-lg overflow-x-auto">
              <code>{snippet.initialCode}</code>
            </pre>
          </div>
        )}

        {snippet.challengeType === 'PREDICT' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#EBA4D2]">预期输出</h3>
            <pre className="font-mono text-sm text-[#6AAFF2] bg-[#6AAFF2] bg-opacity-10 p-4 rounded-lg overflow-x-auto">
              <code>{snippet.expectedOutput}</code>
            </pre>
            {snippet.explanation && (
              <p className="text-sm text-[#EBA4D2]">{snippet.explanation}</p>
            )}
          </div>
        )}
      </div>

      {/* User Input */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-[#EBA4D2]">你的代码</h3>
        <textarea
          ref={textareaRef}
          value={userInput}
          onChange={handleInputChange}
          className="w-full h-40 bg-[#0A0A14] text-[#EBA4D2] font-mono text-sm p-4 rounded-lg border border-[#CC54D0] focus:border-[#6AAFF2] focus:outline-none resize-none transition-colors focus:shadow-[0_0_20px_rgba(106,175,242,0.7)]"
          placeholder={
            snippet.challengeType === 'DEBUG' || snippet.challengeType === 'POLLUTION' ? "在此处输入修正后的完整代码..." :
            snippet.challengeType === 'COMPLETE' ? "在此处根据提示补全代码..." :
            "例如：console.log([1,2,3,4,5].reduce((a,b)=>a+b,0));"
          }
        />
        <div className="text-xs text-[#EBA4D2]">
          💡 提示：仔细检查代码，确保没有语法错误
        </div>
      </div>
    </div>
  );
};

export default ChallengeRenderer;
