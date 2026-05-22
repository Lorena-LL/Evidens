package com.evidens.backend.repositories;

import com.evidens.backend.entities.Version;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface VersionRepository extends JpaRepository<Version, UUID> {

    List<Version> findByUser_Id(UUID userId);

}
