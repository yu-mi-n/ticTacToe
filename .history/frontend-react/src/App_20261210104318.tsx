import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_BASE = "http://localhost:8080/api/game";

export default function Board() {
  const [gameState, setGameState] = useState({
    squares: Array(9).fill(null),
    xIsNext: true,
    winner: null,
    draw: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submittingRef = useRef(false);

  // 初回表示時にSpring Bootから現在の盤面を取得
  useEffect(() => {
    fetch(API_BASE)
      .then((res) => {
        if (!res.ok) throw new Error("サーバーとの通信に失敗しました");
        return res.json();
      })
      .then((data) => setGameState(data))
      .catch((err) => setError(err.message));
  }, []);

  async function handleClick(i) {
    // フロント側のガード：決着済み・埋まっているマス・通信中はAPIを叩かない
    if (
      gameState.winner ||
      gameState.draw ||
      gameState.squares[i] ||
      submittingRef.current
    ) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/move`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ index: i }),
      });
      if (!res.ok) throw new Error("手の送信に失敗しました");
      const updatedState = await res.json();
      setGameState(updatedState);
    } catch (err) {
      setError(err.message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  async function reset() {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/reset`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("リセットに失敗しました");
      const resetState = await res.json();
      setGameState(resetState);
    } catch (err) {
      setError(err.message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  const { squares, xIsNext, winner, draw } = gameState;

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (draw) {
    status = "Draw!";
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="game-container">
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} disabled={isSubmitting} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} disabled={isSubmitting} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} disabled={isSubmitting} />
      </div>

      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} disabled={isSubmitting} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} disabled={isSubmitting} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} disabled={isSubmitting} />
      </div>

      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} disabled={isSubmitting} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} disabled={isSubmitting} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} disabled={isSubmitting} />
      </div>

      <div className="status">{status}</div>
      {error && <div className="error">{error}</div>}

      <Reset onResetClick={reset} disabled={isSubmitting} />
    </div>
  );
}

function Square({ value, onSquareClick, disabled }) {
  return (
    <button className="square" onClick={onSquareClick} disabled={disabled}>
      {value}
    </button>
  );
}

function Reset({ onResetClick, disabled }) {
  return (
    <button className="resetButton" onClick={onResetClick} disabled={disabled}>
      reset
    </button>
  );
}