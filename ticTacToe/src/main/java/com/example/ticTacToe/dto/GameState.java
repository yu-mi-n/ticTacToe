package com.example.ticTacToe.dto;

public record GameState(
        String[] squares,
        boolean xIsNext,
        String winner,
        boolean draw
    ) {
    }