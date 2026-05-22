package com.evidens.backend.dtos;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.UUID;

public record InferenceCreateDTO(
        @JsonProperty("version_id")
        @JsonAlias("versionId")
        UUID versionId,
        String inferenceInput,
        Float map50,
        @JsonProperty("map50_95")
        @JsonAlias("map50_95")
        Float map50_95,
        Float fps,
        Float precision,
        Float recall,
        Float inferenceTime,
        String observations
) {
}
