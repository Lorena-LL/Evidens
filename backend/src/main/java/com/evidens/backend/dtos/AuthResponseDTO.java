package com.evidens.backend.dtos;

import java.util.UUID;

public record AuthResponseDTO(
        String token,
        UUID userId,
        String username
) {
}
