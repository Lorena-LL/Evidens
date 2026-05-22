package com.evidens.backend.dtos;

import com.evidens.backend.entities.User;

import java.util.UUID;

public record UserInfoDTO(
        UUID id,
        String username
) {
    public UserInfoDTO(User user) {
        this(user.getId(), user.getUsername());
    }
}
