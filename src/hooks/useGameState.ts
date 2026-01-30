import { useState, useEffect, useCallback, useRef } from 'react';
import { CODE_SNIPPETS, RANDOM_EVENTS } from '../constants/gameData';
import type { CodeSnippet, RandomEvent, ChallengeType, VictoryState } from '../types/game';
import { useGameFlow } from '../contexts/GameFlowContext';
import { useSound } from './useSound';

interface GameState {
  currentSnippet: CodeSnippet | null;
  userInput: string;
  timeLeft: number;
  sanity: number;
  day: number;
  isActive: boolean;
  displayedCode: string;
  score: number;
  currentChallengeType: ChallengeType | null;
  activeEvent: RandomEvent | null;
  victoryState: VictoryState;
  consecutivePerfectCount: number;
}

const INITIAL_TIME = 60; // 60 seconds per challenge
const INITIAL_SANITY = 100;
const SANITY_PENALTY = 10;

export const useGameState = () => {
  const { navigateTo, setGameResult } = useGameFlow();
  const { play } = useSound();
  const [gameState, setGameState] = useState<GameState>({
    currentSnippet: null,
    userInput: '',
    timeLeft: INITIAL_TIME,
    sanity: INITIAL_SANITY,
    day: 1,
    isActive: false,
    displayedCode: '',
    score: 0,
    currentChallengeType: null,
    activeEvent: null,
    victoryState: null,
    consecutivePerfectCount: 0
  });

  // 根据天数确定挑战类型权重
  const getChallengeTypeWeight = (day: number): { [key in ChallengeType]: number } => {
    if (day <= 3) {
      // 初期主要是简单的DEBUG模式
      return {
        DEBUG: 60,
        POLLUTION: 20,
        COMPLETE: 15,
        PREDICT: 5
      };
    } else if (day <= 7) {
      // 中期增加其他模式的权重
      return {
        DEBUG: 40,
        POLLUTION: 30,
        COMPLETE: 20,
        PREDICT: 10
      };
    } else {
      // 后期各种模式均衡
      return {
        DEBUG: 30,
        POLLUTION: 30,
        COMPLETE: 25,
        PREDICT: 15
      };
    }
  };

  // 根据权重随机选择挑战类型
  const selectChallengeType = (day: number): ChallengeType => {
    const weights = getChallengeTypeWeight(day);
    const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
    const random = Math.random() * totalWeight;

    let cumulativeWeight = 0;
    for (const [type, weight] of Object.entries(weights) as [ChallengeType, number][]) {
      cumulativeWeight += weight;
      if (random <= cumulativeWeight) {
        return type;
      }
    }

    return 'DEBUG'; // 兜底返回
  };

  // 根据难度和挑战类型筛选代码片段
  const getAvailableSnippets = (challengeType: ChallengeType, day: number): CodeSnippet[] => {
    let difficultyFilter: 'easy' | 'medium' | 'hard' = 'easy';

    if (day <= 3) {
      difficultyFilter = 'easy';
    } else if (day <= 7) {
      difficultyFilter = day % 2 === 0 ? 'easy' : 'medium';
    } else if (day <= 14) {
      difficultyFilter = day % 3 === 0 ? 'hard' : 'medium';
    } else {
      difficultyFilter = day % 4 === 0 ? 'hard' : (day % 2 === 0 ? 'medium' : 'easy');
    }

    return CODE_SNIPPETS.filter(snippet =>
      snippet.challengeType === challengeType && snippet.difficulty === difficultyFilter
    );
  };

  // Load a new random snippet from gameData
  const loadNewSnippet = useCallback((shouldActivate: boolean = false) => {
    console.log('loadNewSnippet called, shouldActivate:', shouldActivate);

    setGameState(prev => {
      const challengeType = selectChallengeType(prev.day);
      const availableSnippets = getAvailableSnippets(challengeType, prev.day);

      if (availableSnippets.length === 0) {
        // 如果该类型和难度没有可用题目，使用其他难度
        const fallbackSnippets = CODE_SNIPPETS.filter(snippet => snippet.challengeType === challengeType);
        if (fallbackSnippets.length === 0) {
          // 最后兜底使用DEBUG模式
          const debugSnippets = CODE_SNIPPETS.filter(snippet => snippet.challengeType === 'DEBUG');
          availableSnippets.push(...debugSnippets);
        } else {
          availableSnippets.push(...fallbackSnippets);
        }
      }

      const randomIndex = Math.floor(Math.random() * availableSnippets.length);
      const newSnippet = availableSnippets[randomIndex];

      // 根据挑战类型确定显示的代码
      let displayedCode: string;
      switch (newSnippet.challengeType) {
        case 'DEBUG':
          displayedCode = newSnippet.buggyCode; // 显示有错误的代码，用户需要修复
          break;
        case 'POLLUTION':
          displayedCode = newSnippet.pollutedCode || newSnippet.correctCode; // 显示被污染的代码
          break;
        case 'COMPLETE':
          displayedCode = newSnippet.initialCode; // 显示有占位符的代码，用户需要补全
          break;
        case 'PREDICT':
          displayedCode = newSnippet.code; // 显示完整代码，用户需要预测输出
          break;
        default:
          displayedCode = '';
      }

      const newState = {
        ...prev,
        currentSnippet: newSnippet,
        userInput: '',
        timeLeft: INITIAL_TIME,
        displayedCode: displayedCode,
        currentChallengeType: newSnippet.challengeType,
        activeEvent: null,
        // 根据参数设置 isActive 状态
        isActive: shouldActivate ? true : prev.isActive
      };
      console.log('setGameState in loadNewSnippet, shouldActivate:', shouldActivate, 'newState.isActive:', newState.isActive);
      return newState;
    });
  }, []);

  // 规范化文本函数 - 增强容错率
  const normalizeText = (text: string): string => {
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

  // Debug模式的答案评估 - 增强容错率
  const _evaluateDebug = (userInput: string, snippet: CodeSnippet): boolean => {
    if (snippet.challengeType !== 'DEBUG') return false;

    const normalizedUser = normalizeText(userInput);
    const normalizedCorrect = normalizeText(snippet.correctCode);

    // 基本精确匹配
    if (normalizedUser === normalizedCorrect) {
      return true;
    }

    // 容错率检查 - 允许一定程度的差异
    // 计算相似度
    const userTokens = normalizedUser.split(/\W+/).filter(token => token.length > 0);
    const correctTokens = normalizedCorrect.split(/\W+/).filter(token => token.length > 0);

    const matchedTokens = userTokens.filter(token => correctTokens.includes(token));
    const similarity = matchedTokens.length / correctTokens.length;

    // 如果相似度达到80%以上，认为正确
    if (similarity >= 0.8) {
      return true;
    }

    // 对于简单代码片段，允许更大的容错率
    if (snippet.difficulty === 'easy') {
      // 检查是否包含主要关键词
      const mainKeywords = ['main', 'printf', 'return'];
      const hasAllKeywords = mainKeywords.every(keyword => normalizedUser.includes(keyword));

      // 检查是否有基本的语法结构
      const hasBasicStructure = normalizedUser.includes('{') && normalizedUser.includes('}');

      if (hasAllKeywords && hasBasicStructure) {
        return true;
      }
    }

    return false;
  };

  // Pollution模式的答案评估
  const _evaluatePollution = (userInput: string, snippet: CodeSnippet): boolean => {
    if (snippet.challengeType !== 'POLLUTION') return false;
    const normalizedUser = normalizeText(userInput);
    const normalizedCorrect = normalizeText(snippet.correctCode);
    return normalizedUser === normalizedCorrect;
  };

  // Complete模式的答案评估（允许一定灵活性）
  const _evaluateComplete = (userInput: string, snippet: CodeSnippet): boolean => {
    if (snippet.challengeType !== 'COMPLETE') return false;
    const normalizedUser = normalizeText(userInput);
    const normalizedCorrect = normalizeText(snippet.completeCode);
    return normalizedUser === normalizedCorrect;
  };

  // Predict模式的答案评估（关键词匹配逻辑）
  const _evaluatePredict = (userInput: string, snippet: CodeSnippet): boolean => {
    if (snippet.challengeType !== 'PREDICT') return false;

    // 类型守卫，确保是 PredictCodeSnippet
    const predictSnippet = snippet as any;

    // 检查是否包含基本输出语句
    const hasOutputStatement = /console\.log|print/.test(userInput);
    if (!hasOutputStatement) return false;

    // 检查是否包含 solutionPattern 中的关键词
    if (predictSnippet.solutionPattern && predictSnippet.solutionPattern.length > 0) {
      const normalizedUser = userInput.toLowerCase().trim();
      const matchedPatterns = predictSnippet.solutionPattern.filter((pattern: string) =>
        normalizedUser.includes(pattern.toLowerCase())
      );

      // 至少匹配 2/3 的关键词（向上取整）
      const requiredMatches = Math.ceil(predictSnippet.solutionPattern.length * 0.67);
      return matchedPatterns.length >= requiredMatches;
    }

    // 如果没有定义 solutionPattern，回退到直接比对预期输出
    const normalizedUser = normalizeText(userInput);
    const normalizedCorrect = normalizeText(snippet.expectedOutput);
    return normalizedUser === normalizedCorrect;
  };

  // 通用答案评估方法
  const evaluateAnswer = useCallback(() => {
    if (!gameState.currentSnippet) return false;

    let isCorrect = false;
    const { userInput, currentSnippet } = gameState;

    switch (currentSnippet.challengeType) {
      case 'DEBUG':
        isCorrect = _evaluateDebug(userInput, currentSnippet);
        break;
      case 'POLLUTION':
        isCorrect = _evaluatePollution(userInput, currentSnippet);
        break;
      case 'COMPLETE':
        isCorrect = _evaluateComplete(userInput, currentSnippet);
        break;
      case 'PREDICT':
        isCorrect = _evaluatePredict(userInput, currentSnippet);
        break;
      default:
        isCorrect = false;
    }

    return isCorrect;
  }, [gameState.userInput, gameState.currentSnippet]);

  // 触发随机事件
  const triggerRandomEvent = useCallback(() => {
    // 每日结束后有30%的概率触发事件
    if (Math.random() < 0.3 && RANDOM_EVENTS.length > 0) {
      const randomIndex = Math.floor(Math.random() * RANDOM_EVENTS.length);
      const event = RANDOM_EVENTS[randomIndex];

      setGameState(prev => ({
        ...prev,
        activeEvent: event,
        isActive: false
      }));

      return true; // 表示事件已触发
    }

    return false; // 表示未触发事件
  }, []);

  // Check if user input matches the current snippet
  const checkCompletion = useCallback(() => {
    if (!gameState.currentSnippet) return false;

    const isComplete = evaluateAnswer();

    // 注意：不要在这里自动禁用 isActive
    // 用户应该通过提交按钮手动完成任务
    // if (isComplete) {
    //   setGameState(prev => ({
    //     ...prev,
    //     isActive: false
    //   }));
    // }

    return isComplete;
  }, [gameState.currentSnippet, evaluateAnswer]);

  // Reduce sanity when time runs out or other penalties
  const reduceSanity = useCallback((amount: number = SANITY_PENALTY) => {
    setGameState(prev => {
      const newSanity = Math.max(0, prev.sanity - amount);
      return {
        ...prev,
        sanity: newSanity,
        isActive: newSanity > 0 ? prev.isActive : false
      };
    });
  }, []);

  // Move to the next day
  const nextDay = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      day: prev.day + 1,
      sanity: INITIAL_SANITY // Reset sanity for new day
    }));
    // 每日结束后可能触发事件
    setTimeout(() => {
      triggerRandomEvent();
    }, 1000);
  }, [triggerRandomEvent]);

  // 打字音效节流定时器
  const typeSoundTimerRef = useRef<number>(0);

  // Handle user input change - 添加打字音效（节流）
  const handleInputChange = useCallback((input: string) => {
    // 打字音效节流逻辑（每200ms播放一次）
    const now = Date.now();
    if (now - typeSoundTimerRef.current > 200) {
      play('type');
      typeSoundTimerRef.current = now;
    }

    setGameState(prev => ({
      ...prev,
      userInput: input
    }));
  }, [play]);

  // Start or resume the game
  const startGame = useCallback(() => {
    setGameState(prev => {
      // 如果已经在游戏中，什么都不做
      if (prev.isActive) {
        return prev;
      }
      
      // 有片段，激活游戏
      if (prev.currentSnippet) {
        return {
          ...prev,
          isActive: true
        };
      }
      
      // 没有片段，返回当前状态
      return prev;
    });
  }, []);

  // Pause the game
  const pauseGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isActive: false
    }));
  }, []);

  // Reset game state
  const resetGame = useCallback(() => {
    setGameState({
      currentSnippet: null,
      userInput: '',
      timeLeft: INITIAL_TIME,
      sanity: INITIAL_SANITY,
      day: 1,
      isActive: false,
      displayedCode: '',
      score: 0,
      currentChallengeType: null,
      activeEvent: null,
      victoryState: null,
      consecutivePerfectCount: 0
    });
    // 延迟加载，确保状态已重置
    setTimeout(() => {
      loadNewSnippet();
    }, 0);
  }, [loadNewSnippet]);

  // Game main loop - handle countdown and game state updates
  useEffect(() => {
    if (!gameState.isActive) return;

    const timer = setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;

        // Time's up
        if (newTimeLeft <= 0) {
          const newSanity = Math.max(0, prev.sanity - SANITY_PENALTY);
          const gameOver = newSanity <= 0;

          if (gameOver) {
            setGameResult({
              isVictory: false,
              score: prev.score,
              days: prev.day
            });
            navigateTo('result');
          }

          return {
            ...prev,
            timeLeft: 0,
            isActive: false,
            sanity: newSanity,
            consecutivePerfectCount: 0
          };
        }

        return {
          ...prev,
          timeLeft: newTimeLeft
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.isActive]);

  // Check for completion when user input changes
  useEffect(() => {
    if (gameState.isActive && gameState.currentSnippet) {
      checkCompletion();
    }
  }, [gameState.userInput, gameState.isActive, gameState.currentSnippet, checkCompletion]);

  // Handle submit
  const handleSubmit = useCallback(() => {
    if (!gameState.currentSnippet || !gameState.isActive) return;

    const isCorrect = evaluateAnswer();

    // 播放音效
    if (isCorrect) {
      play('correct');
    } else {
      play('error');
      // 可选择性地添加故障音效
      setTimeout(() => play('glitch'), 200);
    }

    if (isCorrect) {
      // 预先计算胜利条件，用于决定是否加载下一题
      const newScore = gameState.score + 100;
      const newConsecutivePerfect = gameState.consecutivePerfectCount + 1;
      const willHaveVictory =
        newConsecutivePerfect >= 5 || newScore >= 250 || gameState.day >= 3;

      // 正确答案，增加得分并检查胜利条件
      setGameState(prev => {
        const nextScore = prev.score + 100;
        const nextConsecutivePerfect = prev.consecutivePerfectCount + 1;

        // 胜利条件检测（优先级：perfectionist > master > survived）
        let newVictoryState: VictoryState = null;
        if (nextConsecutivePerfect >= 5) {
          newVictoryState = 'perfectionist';
        } else if (nextScore >= 250) {
          newVictoryState = 'master';
        } else if (prev.day >= 3) {
          newVictoryState = 'survived';
        }

        // 如果达成胜利条件，设置游戏结果并跳转
        if (newVictoryState) {
          setGameResult({
            isVictory: true,
            victoryState: newVictoryState,
            score: nextScore,
            days: prev.day
          });
          navigateTo('result');
        }

        return {
          ...prev,
          score: nextScore,
          consecutivePerfectCount: nextConsecutivePerfect,
          victoryState: newVictoryState,
          isActive: newVictoryState === null
        };
      });

      // 仅在未达成胜利时延迟加载下一个片段
      if (!willHaveVictory) {
        setTimeout(() => {
          loadNewSnippet();
        }, 1000);
      }
    } else {
      // 错误答案，减少理智值并重置连续完美计数
      setGameState(prev => {
        const newSanity = Math.max(0, prev.sanity - 10);
        const gameOver = newSanity <= 0;

        if (gameOver) {
          setGameResult({
            isVictory: false,
            score: prev.score,
            days: prev.day
          });
          navigateTo('result');
        }

        return {
          ...prev,
          sanity: newSanity,
          consecutivePerfectCount: 0,
          isActive: newSanity > 0
        };
      });
    }
  }, [gameState.currentSnippet, gameState.isActive, gameState.score, gameState.consecutivePerfectCount, gameState.day, evaluateAnswer, loadNewSnippet]);

  // Handle event choice
  const handleEventChoice = useCallback((choiceIndex: number) => {
    if (!gameState.activeEvent) return;

    const choice = gameState.activeEvent.choices[choiceIndex];
    if (!choice) return;

    setGameState(prev => ({
      ...prev,
      sanity: Math.max(0, Math.min(100, prev.sanity + (choice.effect.sanity || 0))),
      score: prev.score + (choice.effect.score || 0),
      timeLeft: Math.max(0, prev.timeLeft + (choice.effect.timeBonus || 0)),
      activeEvent: null
    }));
  }, [gameState.activeEvent]);

  return {
    // State
    currentSnippet: gameState.currentSnippet,
    userInput: gameState.userInput,
    timeLeft: gameState.timeLeft,
    sanity: gameState.sanity,
    day: gameState.day,
    isActive: gameState.isActive,
    displayedCode: gameState.displayedCode,
    score: gameState.score,
    currentChallengeType: gameState.currentChallengeType,
    activeEvent: gameState.activeEvent,
    victoryState: gameState.victoryState,

    // Methods
    loadNewSnippet,
    checkCompletion,
    reduceSanity,
    nextDay,
    handleInputChange,
    startGame,
    pauseGame,
    resetGame,
    evaluateAnswer,
    triggerRandomEvent,
    handleEventChoice,
    handleSubmit
  };
};
