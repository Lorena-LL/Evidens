package com.evidens.backend.repositories;

import com.evidens.backend.entities.Inference;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface InferenceRepository extends JpaRepository<Inference, UUID> {

    List<Inference> findByVersion_Id(UUID versionId);

    List<Inference> findByVersion_User_Id(UUID userId);
}
