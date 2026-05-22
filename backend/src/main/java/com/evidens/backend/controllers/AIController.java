package com.evidens.backend.controllers;

import com.evidens.backend.dtos.InferenceAnalysisDTO;
import com.evidens.backend.services.AIService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<String> analyzeInference(
            @RequestBody InferenceAnalysisDTO dto
    ) {
        return ResponseEntity.ok(
                aiService.analyzeInference(dto)
        );
    }
}