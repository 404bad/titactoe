import { useState } from 'react'
import './App.css'

const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
]

function checkResult(board) {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return { winner: board[a], line: [a, b, c] }
  }
  if (board.every(Boolean)) return { draw: true }
  return null
}

function Cell({ value, onClick, highlight }) {
  return (
    <button
      className={`cell ${highlight ? 'win' : ''} ${value ? 'filled' : ''}`}
      onClick={onClick}
    >
      <span className={value === 'X' ? 'x' : 'o'}>{value}</span>
    </button>
  )
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(''))
  const [turn, setTurn] = useState('X')

  const result = checkResult(board)
  const winLine = result?.line ?? []
  const over = Boolean(result)

  function move(i) {
    if (board[i] || over) return
    const next = board.slice()
    next[i] = turn
    setBoard(next)
    setTurn(t => t === 'X' ? 'O' : 'X')
  }

  function reset() {
    setBoard(Array(9).fill(''))
    setTurn('X')
  }

  const status = result
    ? result.draw ? "It's a draw!" : `${result.winner} wins!`
    : `${turn}'s turn`

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <p className={`status ${result && !result.draw ? 'winner' : ''}`}>{status}</p>
      <div className="board">
        {board.map((v, i) => (
          <Cell
            key={i}
            value={v}
            onClick={() => move(i)}
            highlight={winLine.includes(i)}
          />
        ))}
      </div>
      <button className="reset" onClick={reset}>New game</button>
    </div>
  )
}
