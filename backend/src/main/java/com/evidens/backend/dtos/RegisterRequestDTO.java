package com.evidens.backend.dtos;

public record RegisterRequestDTO(
        String username,
        String email,
        String password
) {
}
