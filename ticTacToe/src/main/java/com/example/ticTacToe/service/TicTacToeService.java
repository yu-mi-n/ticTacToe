package com.example.ticTacToe.service;

import java.util.Arrays;

import org.springframework.stereotype.Service;

import com.example.ticTacToe.dto.GameState;

@Service
public class TicTacToeService {

    private final String[] squares = new String[9];
    private boolean xIsNext = true;

    public synchronized GameState getState() {
        String winner = calculateWinner();
        boolean isDraw = (winner == null) && isBoardFull();
        return new GameState(squares.clone(), xIsNext, winner, isDraw);
    }

    public synchronized GameState playMove(int index) {
        // 範囲外・決着済み・すでに埋まっているマスへの不正リクエストをブロック
        if (index < 0 || index >= 9 || calculateWinner() != null || squares[index] != null) {
            return getState();
        }

        squares[index] = xIsNext ? "X" : "O";
        xIsNext = !xIsNext;
        return getState();
    }

    public synchronized GameState reset() {
        Arrays.fill(squares, null);
        xIsNext = true;
        return getState();
    }

    private String calculateWinner() {
        int[][] lines = { { 0, 1, 2 }, { 3, 4, 5 }, { 6, 7, 8 }, { 0, 3, 6 }, { 1, 4, 7 }, { 2, 5, 8 }, { 0, 4, 8 },
                { 2, 4, 6 } };

        for (int[] line : lines) {
            String a = squares[line[0]];
            String b = squares[line[1]];
            String c = squares[line[2]];
            if (a != null && a.equals(b) && a.equals(c)) {
                return a;
            }
        }
        return null;
    }

    private boolean isBoardFull() {
        for (String square : squares) {
            if (square == null) {
                return false;
            }
        }
        return true;
    }
}