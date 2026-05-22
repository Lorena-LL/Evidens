package com.evidens.backend.dtos;

public record LoginRequestDTO(
        String email,
        String password
) {}
