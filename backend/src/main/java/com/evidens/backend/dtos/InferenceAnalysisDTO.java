package com.evidens.backend.dtos;

public record InferenceAnalysisDTO(
        Float map50,
        Float map50_95,
        Float fps,
        Float precision,
        Float recall,
        Float inferenceTime,
        String observations
) {
}