import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/global.css'
import './styles/terminal.css'
import App from './App.tsx'
import { GameFlowProvider } from './contexts/GameFlowContext.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'

const rootEl = document.getElementById('root')
if (!rootEl) {
  document.body.innerHTML = '<div style="padding:20px;background:#0a0a0a;color:#f44;font-family:monospace;">错误: 未找到 #root 节点</div>'
  throw new Error('Root element #root not found')
}

try {
  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <GameFlowProvider>
          <App />
        </GameFlowProvider>
      </ErrorBoundary>
    </StrictMode>,
  )
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err)
  rootEl.innerHTML = `<div style="min-height:100vh;padding:24px;background:#0a0a0a;color:#f44;font-family:monospace;font-size:14px;">初始化失败: ${msg}</div>`
  console.error('App mount error:', err)
}
