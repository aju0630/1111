import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'
import { GameFlowProvider } from './contexts/GameFlowContext'

describe('App', () => {
  it('首页应渲染标题和初始化按钮', () => {
    render(
      <GameFlowProvider>
        <App />
      </GameFlowProvider>,
    )
    expect(screen.getByText(/程序员求生协议/)).toBeInTheDocument()
    expect(screen.getByText(/初始化系统/)).toBeInTheDocument()
    expect(screen.getByTestId('start-button')).toBeInTheDocument()
  })
})
