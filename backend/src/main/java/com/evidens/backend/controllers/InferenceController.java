package com.evidens.backend.controllers;

import com.evidens.backend.dtos.InferenceCreateDTO;
import com.evidens.backend.dtos.InferenceFullDTO;
import com.evidens.backend.services.InferenceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/inferences")
@CrossOrigin
public class InferenceController {

    private final InferenceService inferenceService;

    public InferenceController(InferenceService inferenceService) {
        this.inferenceService = inferenceService;
    }

    @GetMapping
    public ResponseEntity<List<InferenceFullDTO>> getAllInferences() {
        return ResponseEntity.ok(inferenceService.findAllInferences());
    }

    @PostMapping
    public ResponseEntity<InferenceFullDTO> createInference(@RequestBody InferenceCreateDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(inferenceService.createInference(request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<InferenceFullDTO>> getInferencesByUserId(@PathVariable UUID userId) {
        return ResponseEntity.ok(inferenceService.findInferencesByUserId(userId));
    }
}
