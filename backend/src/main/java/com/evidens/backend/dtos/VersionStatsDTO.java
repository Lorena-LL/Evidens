package com.evidens.backend.dtos;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;
import java.util.UUID;

public record VersionStatsDTO(
        UUID id,
        @JsonProperty("user_id")
        UUID userId,
        String name,
        String architecture,
        String backbone,
        Float nrParameters,
        String inputSize,
        String trainingDataset,
        Integer epochs,
        Integer batchSize,
        String technicalInfo,
        Float map50Best,
        Integer nrInferences,
        Float map50Avg,
        Float FPSAvg,
        Float precisionAvg,
        @JsonProperty("created_at")
        LocalDateTime createdAt
) {
}
