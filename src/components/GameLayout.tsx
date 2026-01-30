import React from 'react';
import type { GameState, VictoryState } from '../types/game';
import GameOverModal from './GameOverModal';
import StatusBar from './common/StatusBar';

interface GameLayoutProps {
  gameState: GameState;
  victoryState?: VictoryState;
  resetGame?: () => void;
  children: React.ReactNode;
}

const GameLayout: React.FC<GameLayoutProps> = ({
  gameState,
  victoryState = null,
  resetGame = () => {},
  children
}) => {
  return (
    <div className="min-h-screen bg-[#21174B]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-[#CC54D0] text-center mb-2 neon-glow">
            程序员打字求生
          </h1>
          <p className="text-[#EBA4D2] text-center">
            在代码世界中保持理智，生存下去！
          </p>
        </header>

        {/* Status Bar */}
        <StatusBar
          sanity={gameState.sanity}
          day={gameState.day}
          score={gameState.score}
          consecutivePerfectCount={0}
        />

        {/* Main Content */}
        <main className="bg-[#0A0A14] border-4 border-[#CC54D0] rounded-lg p-8 shadow-[0_0_30px_rgba(204,84,208,0.5)]">
          {children}
        </main>

        {/* Footer */}
        <footer className="mt-8 text-center text-[#EBA4D2] text-sm">
          <p>保持冷静，继续编码 | 理智值过低会导致游戏结束</p>
        </footer>
      </div>

      {/* Game Over Modal */}
      {(gameState.sanity <= 0 || victoryState !== null) && (
        <GameOverModal
          isOpen={true}
          reason={gameState.sanity <= 0 ? 'sanity' : 'success'}
          score={gameState.score}
          days={gameState.day}
          victoryState={victoryState}
          onRestart={resetGame}
        />
      )}
    </div>
  );
};

export default GameLayout;
