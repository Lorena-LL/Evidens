package com.evidens.backend.dtos;

import com.evidens.backend.entities.Inference;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;
import java.util.UUID;

public record InferenceFullDTO(
        UUID id,
        @JsonProperty("version_id")
        UUID versionId,
        String versionName,
        @JsonProperty("user_id")
        UUID userId,
        String username,
        String inferenceInput,
        Float map50,
        @JsonProperty("map50_95")
        Float map50_95,
        Float fps,
        Float precision,
        Float recall,
        Float inferenceTime,
        String observations,
        @JsonProperty("created_at")
        LocalDateTime createdAt
) {
    public InferenceFullDTO(Inference inference) {
        this(
                inference.getId(),
                inference.getVersion() != null ? inference.getVersion().getId() : null,
                inference.getVersion() != null ? inference.getVersion().getName() : null,
                inference.getVersion() != null && inference.getVersion().getUser() != null
                        ? inference.getVersion().getUser().getId()
                        : null,
                inference.getVersion() != null && inference.getVersion().getUser() != null
                        ? inference.getVersion().getUser().getUsername()
                        : null,
                inference.getInferenceInput(),
                inference.getMap50(),
                inference.getMap50_95(),
                inference.getFps(),
                inference.getPrecision(),
                inference.getRecall(),
                inference.getInferenceTime(),
                inference.getObservations(),
                inference.getCreatedAt()
        );
    }
}
