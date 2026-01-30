import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ChallengeRenderer from './ChallengeRenderer';
import type { CodeSnippet } from '../types/game';

// Mock data for testing
const debugSnippet: CodeSnippet = {
  id: 'test1',
  name: 'Debug Test',
  challengeType: 'DEBUG',
  language: 'js',
  difficulty: 'easy',
  buggyCode: 'function add(a, b) { retrun a + b; }',
  correctCode: 'function add(a, b) { return a + b; }',
  hint: '检查函数返回语句',
  errorDescription: 'return 拼写错误',
};

const pollutionSnippet: CodeSnippet = {
  id: 'test2',
  name: 'Pollution Test',
  challengeType: 'POLLUTION',
  language: 'js',
  difficulty: 'easy',
  correctCode: 'function greet(name) { return `Hello, ${name}!`; }',
  pollutedCode: 'function greet(name) { return `Hello, ${name}`; }',
  pollutionLevel: 15,
};

const completeSnippet: CodeSnippet = {
  id: 'test3',
  name: 'Complete Test',
  challengeType: 'COMPLETE',
  language: 'js',
  difficulty: 'easy',
  initialCode: 'function calculateArea(radius) { return Math.PI * Math.pow(radius, __); }',
  completeCode: 'function calculateArea(radius) { return Math.PI * Math.pow(radius, 2); }',
  placeholders: ['2'],
};

const predictSnippet: CodeSnippet = {
  id: 'test4',
  name: 'Predict Test',
  challengeType: 'PREDICT',
  language: 'js',
  difficulty: 'easy',
  code: 'const numbers = [1, 2, 3, 4, 5]; const sum = numbers.reduce((a, b) => a + b, 0);',
  expectedOutput: '15',
  explanation: '计算数组中所有数字的总和',
};

describe('ChallengeRenderer Component', () => {
  it('renders correctly with DEBUG challenge type', () => {
    render(
      <ChallengeRenderer
        snippet={debugSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.getByText('Debug Test')).toBeInTheDocument();
    expect(screen.getByText('找出并修正 Bug')).toBeInTheDocument();
    expect(screen.getByText(debugSnippet.buggyCode)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('在此处输入修正后的完整代码...')).toBeInTheDocument();
  });

  it('renders correctly with POLLUTION challenge type', () => {
    render(
      <ChallengeRenderer
        snippet={pollutionSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.getByText('Pollution Test')).toBeInTheDocument();
    expect(screen.getByText('代码被污染，请还原')).toBeInTheDocument();
    expect(screen.getByText(pollutionSnippet.pollutedCode as string)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('在此处输入修正后的完整代码...')).toBeInTheDocument();
  });

  it('renders correctly with COMPLETE challenge type', () => {
    render(
      <ChallengeRenderer
        snippet={completeSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.getByText('Complete Test')).toBeInTheDocument();
    expect(screen.getByText('根据提示补全代码')).toBeInTheDocument();
    expect(screen.getByText(completeSnippet.initialCode)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('在此处根据提示补全代码...')).toBeInTheDocument();
  });

  it('renders correctly with PREDICT challenge type', () => {
    render(
      <ChallengeRenderer
        snippet={predictSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.getByText('Predict Test')).toBeInTheDocument();
    expect(screen.getByText('编写代码，使其输出预期结果')).toBeInTheDocument();
    expect(screen.getByText(predictSnippet.expectedOutput)).toBeInTheDocument();
    expect(screen.getByText(predictSnippet.explanation as string)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('例如：console.log([1,2,3,4,5].reduce((a,b)=>a+b,0));')).toBeInTheDocument();
  });

  it('handles user input correctly', () => {
    const handleInputChange = vi.fn();
    render(
      <ChallengeRenderer
        snippet={debugSnippet}
        userInput=""
        onInputChange={handleInputChange}
      />
    );

    const textarea = screen.getByPlaceholderText('在此处输入修正后的完整代码...');
    fireEvent.change(textarea, { target: { value: 'test input' } });

    expect(handleInputChange).toHaveBeenCalledWith('test input');
  });

  it('displays hint when available', () => {
    render(
      <ChallengeRenderer
        snippet={debugSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.getByText((content) => content.includes(debugSnippet.hint as string))).toBeInTheDocument();
  });

  it('renders without hint when not available', () => {
    render(
      <ChallengeRenderer
        snippet={pollutionSnippet}
        userInput=""
        onInputChange={vi.fn()}
      />
    );

    expect(screen.queryByText('💡 提示：')).not.toBeInTheDocument();
  });
});
