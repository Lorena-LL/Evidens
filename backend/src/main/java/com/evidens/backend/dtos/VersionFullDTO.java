package com.evidens.backend.dtos;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.evidens.backend.entities.Version;

import java.time.LocalDateTime;
import java.util.UUID;

public record VersionFullDTO (
        UUID id,
        @JsonProperty("user_id")
        UUID userId,
        String name,
        String username,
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
        @JsonProperty("created_at")
        LocalDateTime createdAt
){
    public VersionFullDTO(Version version) {
        this(
                version.getId(),
                version.getUser() != null ? version.getUser().getId() : null,
                version.getName(),
                version.getUser() != null ? version.getUser().getUsername() : null,
                version.getArchitecture(),
                version.getBackbone(),
                version.getNrParameters(),
                version.getInputSize(),
                version.getTrainingDataset(),
                version.getEpochs(),
                version.getBatchSize(),
                version.getTechnicalInfo(),
                null,
                null,
                version.getCreatedAt()
        );
    }

    public VersionFullDTO(Version version, Float map50Best, Integer nrInferences) {
        this(
                version.getId(),
                version.getUser() != null ? version.getUser().getId() : null,
                version.getName(),
                version.getUser() != null ? version.getUser().getUsername() : null,
                version.getArchitecture(),
                version.getBackbone(),
                version.getNrParameters(),
                version.getInputSize(),
                version.getTrainingDataset(),
                version.getEpochs(),
                version.getBatchSize(),
                version.getTechnicalInfo(),
                map50Best,
                nrInferences,
                version.getCreatedAt()
        );
    }
}
