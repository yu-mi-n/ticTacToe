import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_BASE = "http://localhost:8080/api/game";

// マスに入る値の型定義
type Player = "X" | "O";
type SquareValue = Player | null;

// Spring Bootの GameState record と対応する型定義
interface GameState {
  squares: SquareValue[];
  xIsNext: boolean;
  winner: SquareValue;
  draw: boolean;
}

interface SquareProps {
  value: SquareValue;
  onSquareClick: () => void;
  disabled: boolean;
}

interface ResetProps {
  onResetClick: () => void;
  disabled: boolean;
}

export default function Board() {
  const [gameState, setGameState] = useState<GameState>({
    squares: Array<SquareValue>(9).fill(null),
    xIsNext: true,
    winner: null,
    draw: false,
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const submittingRef = useRef<boolean>(false);

  // 初回表示時にSpring Bootから現在の盤面を取得
  useEffect(() => {
    const fetchInitialState = async () => {
      try {
        const res = await fetch(API_BASE);
        if (!res.ok) {
          throw new Error("サーバーとの通信に失敗しました");
        }
        const data: GameState = await res.json();
        setGameState(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "通信エラーが発生しました");
      }
    };

    fetchInitialState();
  }, []);

  async function handleClick(i: number): Promise<void> {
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
      if (!res.ok) {
        throw new Error("手の送信に失敗しました");
      }
      const updatedState: GameState = await res.json();
      setGameState(updatedState);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "通信エラーが発生しました");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  async function reset(): Promise<void> {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/reset`, {
        method: "POST",
      });
      if (!res.ok) {
        throw new Error("リセットに失敗しました");
      }
      const resetState: GameState = await res.json();
      setGameState(resetState);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "通信エラーが発生しました");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  const { squares, xIsNext, winner, draw } = gameState;

  let status: string;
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

function Square({ value, onSquareClick, disabled }: SquareProps) {
  return (
    <button className="square" onClick={onSquareClick} disabled={disabled}>
      {value}
    </button>
  );
}

function Reset({ onResetClick, disabled }: ResetProps) {
  return (
    <button className="resetButton" onClick={onResetClick} disabled={disabled}>
      reset
    </button>
  );
}