import React from 'react';
import { useGameFlow } from './contexts/GameFlowContext';
import StartPage from './pages/StartPage';

import PlotPage from './pages/PlotPage';

import MainGamePage from './pages/MainGamePage';
import ResultPage from './pages/ResultPage';
import GalleryPage from './pages/GalleryPage';

const App: React.FC = () => {
  const { currentPage } = useGameFlow();

  return (
    <div className="app-container">
      {/* 页面切换动画 */}
      <div className="page-transition">
        {(() => {
          switch (currentPage) {
            case 'start':
              return <StartPage key="start" />;
            case 'plot':
              return <PlotPage key="plot" />;
            case 'main':
              return <MainGamePage key="main" />;
            case 'result':
              return <ResultPage key="result" />;
            case 'gallery':
              return <GalleryPage key="gallery" />;
            default:
              return <StartPage key="default" />;
          }
        })()}
      </div>
    </div>
  );
};

export default App;