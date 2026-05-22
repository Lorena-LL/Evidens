package com.evidens.backend.dtos;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.UUID;

public record VersionCreateDTO(
        @JsonProperty("user_id")
        @JsonAlias("userId")
        UUID userId,
        String name,
        String architecture,
        String backbone,
        Float nrParameters,
        String inputSize,
        String trainingDataset,
        Integer epochs,
        Integer batchSize,
        String technicalInfo
) {
}
