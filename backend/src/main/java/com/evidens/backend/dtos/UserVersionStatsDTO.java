package com.evidens.backend.dtos;

public record UserVersionStatsDTO(
        Integer nrVersions,
        Integer nrInferences,
        Float map50BestValue,
        String map50BestVersionName,
        Float fpsBestValue,
        String fpsBestVersionName
) {
}
