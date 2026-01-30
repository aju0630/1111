import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// 定义页面枚举类型
export type GamePage = 'start' | 'plot' | 'main' | 'result' | 'gallery';

// 定义游戏结果类型
export interface GameResult {
  isVictory: boolean;
  victoryState?: string;
  score: number;
  days: number;
}

// 定义上下文类型
interface GameFlowContextType {
  currentPage: GamePage;
  navigateTo: (page: GamePage) => void;
  gameResult: GameResult | null;
  setGameResult: (result: GameResult | null) => void;
}

// 创建上下文
const GameFlowContext = createContext<GameFlowContextType | undefined>(undefined);

// 提供者组件的 Props 类型
interface GameFlowProviderProps {
  children: ReactNode;
}

// 创建提供者组件
export const GameFlowProvider: React.FC<GameFlowProviderProps> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<GamePage>('start');
  const [gameResult, setGameResult] = useState<GameResult | null>(null);

  // 页面跳转函数
  const navigateTo = (page: GamePage) => {
    setCurrentPage(page);
  };

  // 上下文值
  const contextValue: GameFlowContextType = {
    currentPage,
    navigateTo,
    gameResult,
    setGameResult,
  };

  return (
    <GameFlowContext.Provider value={contextValue}>
      {children}
    </GameFlowContext.Provider>
  );
};

// 自定义 Hook 用于访问上下文
export const useGameFlow = () => {
  const context = useContext(GameFlowContext);
  if (context === undefined) {
    throw new Error('useGameFlow must be used within a GameFlowProvider');
  }
  return context;
};

export default GameFlowContext;