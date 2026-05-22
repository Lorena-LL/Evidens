package com.evidens.backend.services;

import com.evidens.backend.dtos.InferenceCreateDTO;
import com.evidens.backend.dtos.InferenceFullDTO;
import com.evidens.backend.entities.Inference;
import com.evidens.backend.entities.Version;
import com.evidens.backend.repositories.InferenceRepository;
import com.evidens.backend.repositories.UserRepository;
import com.evidens.backend.repositories.VersionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class InferenceService {

    private static final Logger LOGGER = LoggerFactory.getLogger(InferenceService.class);
    private final InferenceRepository inferenceRepository;
    private final VersionRepository versionRepository;
    private final UserRepository userRepository;

    public InferenceService(
            InferenceRepository inferenceRepository,
            VersionRepository versionRepository,
            UserRepository userRepository
    ) {
        this.inferenceRepository = inferenceRepository;
        this.versionRepository = versionRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<InferenceFullDTO> findAllInferences() {
        return inferenceRepository.findAll()
                .stream()
                .map(InferenceFullDTO::new)
                .toList();
    }

    @Transactional
    public InferenceFullDTO createInference(InferenceCreateDTO request) {
        if (request == null || request.versionId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "version_id is required");
        }
        if (isBlank(request.inferenceInput())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "inferenceInput is required");
        }

        Version version = versionRepository.findById(request.versionId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Version not found"));

        Inference inference = new Inference();
        inference.setVersion(version);
        inference.setInferenceInput(request.inferenceInput());
        inference.setMap50(request.map50());
        inference.setMap50_95(request.map50_95());
        inference.setFps(request.fps());
        inference.setPrecision(request.precision());
        inference.setRecall(request.recall());
        inference.setInferenceTime(request.inferenceTime());
        inference.setObservations(request.observations());
        inference.setCreatedAt(LocalDateTime.now());

        Inference savedInference = inferenceRepository.save(inference);
        LOGGER.info("Created inference {} for version {}", savedInference.getId(), version.getId());
        return new InferenceFullDTO(savedInference);
    }

    @Transactional(readOnly = true)
    public List<InferenceFullDTO> findInferencesByUserId(UUID userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }

        return inferenceRepository.findByVersion_User_Id(userId)
                .stream()
                .map(InferenceFullDTO::new)
                .toList();
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
