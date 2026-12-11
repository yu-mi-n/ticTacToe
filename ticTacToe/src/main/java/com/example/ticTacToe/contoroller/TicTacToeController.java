package com.example.ticTacToe.contoroller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ticTacToe.dto.GameState;
import com.example.ticTacToe.dto.MoveRequest;
import com.example.ticTacToe.service.TicTacToeService;

@RestController
@RequestMapping("/api/game")
@CrossOrigin(origins = "http://localhost:5173")
public class TicTacToeController {

    private final TicTacToeService gameService;

    public TicTacToeController(TicTacToeService gameService) {
        this.gameService = gameService;
    }

    @GetMapping
    public GameState getGame() {
        return gameService.getState();
    }

    @PostMapping("/move")
    public GameState makeMove(@RequestBody MoveRequest request) {
        return gameService.playMove(request.index());
    }

    @PostMapping("/reset")
    public GameState resetGame() {
        return gameService.reset();
    }
}