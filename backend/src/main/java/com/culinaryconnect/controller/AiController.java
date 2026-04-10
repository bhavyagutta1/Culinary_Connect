package com.culinaryconnect.controller;
import com.culinaryconnect.dto.*;
import com.culinaryconnect.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/chat")
    public ResponseEntity<AiResponse> chat(@RequestBody AiRequest req) {
        return ResponseEntity.ok(aiService.chat(req));
    }
}
