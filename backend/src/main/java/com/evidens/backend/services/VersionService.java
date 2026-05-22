package com.evidens.backend.services;

import com.evidens.backend.dtos.VersionCreateDTO;
import com.evidens.backend.dtos.VersionFullDTO;
import com.evidens.backend.dtos.VersionStatsDTO;
import com.evidens.backend.dtos.UserVersionStatsDTO;
import com.evidens.backend.entities.Inference;
import com.evidens.backend.entities.User;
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

import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
public class VersionService {

    private static final Logger LOGGER = LoggerFactory.getLogger(VersionService.class);
    private final VersionRepository versionRepository;
    private final UserRepository userRepository;
    private final InferenceRepository inferenceRepository;

    public VersionService(
            VersionRepository versionRepository,
            UserRepository userRepository,
            InferenceRepository inferenceRepository
    ) {
        this.versionRepository = versionRepository;
        this.userRepository = userRepository;
        this.inferenceRepository = inferenceRepository;
    }

    @Transactional(readOnly = true)
    public List<VersionFullDTO> findAllVersions() {
        return versionRepository.findAll()
                .stream()
                .map(this::toVersionFullDTOWithStats)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<VersionFullDTO> findVersionsByUserId(UUID userId){
        return versionRepository.findByUser_Id(userId)
                .stream()
                .map(this::toVersionFullDTOWithStats)
                .toList();
    }

    @Transactional
    public VersionFullDTO createVersion(VersionCreateDTO versionCreateDTO) {
        if (versionCreateDTO.userId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "user_id is required");
        }
        if (isBlank(versionCreateDTO.name())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "name is required");
        }
        if (isBlank(versionCreateDTO.architecture())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "architecture is required");
        }
        if (isBlank(versionCreateDTO.backbone())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "backbone is required");
        }

        User user = userRepository.findById(versionCreateDTO.userId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        Version version = new Version();
        version.setUser(user);
        version.setName(versionCreateDTO.name());
        version.setArchitecture(versionCreateDTO.architecture());
        version.setBackbone(versionCreateDTO.backbone());
        version.setNrParameters(versionCreateDTO.nrParameters());
        version.setInputSize(versionCreateDTO.inputSize());
        version.setTrainingDataset(versionCreateDTO.trainingDataset());
        version.setEpochs(versionCreateDTO.epochs());
        version.setBatchSize(versionCreateDTO.batchSize());
        version.setTechnicalInfo(versionCreateDTO.technicalInfo());

        Version savedVersion = versionRepository.save(version);
        LOGGER.info("Created version {} for user {}", savedVersion.getId(), user.getId());
        return new VersionFullDTO(savedVersion);
    }

    @Transactional(readOnly = true)
    public List<VersionStatsDTO> getVersionsStatsByUserId(UUID userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }

        return versionRepository.findByUser_Id(userId)
                .stream()
                .map(this::toVersionStatsDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<VersionStatsDTO> getAllVersionsStats() {
        return versionRepository.findAll()
                .stream()
                .map(this::toVersionStatsDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public UserVersionStatsDTO getStatsByUserId(UUID userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }

        List<Version> versions = versionRepository.findByUser_Id(userId);
        List<Inference> inferences = inferenceRepository.findByVersion_User_Id(userId);

        Optional<Inference> bestMap50Inference = inferences.stream()
                .filter(inference -> inference.getMap50() != null)
                .max(Comparator.comparing(Inference::getMap50));
        Optional<Inference> bestFpsInference = inferences.stream()
                .filter(inference -> inference.getFps() != null)
                .max(Comparator.comparing(Inference::getFps));

        return new UserVersionStatsDTO(
                versions.size(),
                inferences.size(),
                bestMap50Inference.map(Inference::getMap50).orElse(null),
                bestMap50Inference.map(this::getVersionName).orElse(null),
                bestFpsInference.map(Inference::getFps).orElse(null),
                bestFpsInference.map(this::getVersionName).orElse(null)
        );
    }

    @Transactional(readOnly = true)
    public UserVersionStatsDTO getGlobalStats() {

        List<Version> versions = versionRepository.findAll();
        List<Inference> inferences = inferenceRepository.findAll();

        Optional<Inference> bestMap50Inference = inferences.stream()
                .filter(inf -> inf.getMap50() != null)
                .max(Comparator.comparing(Inference::getMap50));

        Optional<Inference> bestFpsInference = inferences.stream()
                .filter(inf -> inf.getFps() != null)
                .max(Comparator.comparing(Inference::getFps));

        return new UserVersionStatsDTO(
                versions.size(),
                inferences.size(),
                bestMap50Inference.map(Inference::getMap50).orElse(null),
                bestMap50Inference.map(this::getVersionNameUsername).orElse(null),
                bestFpsInference.map(Inference::getFps).orElse(null),
                bestFpsInference.map(this::getVersionNameUsername).orElse(null)
        );
    }

    private VersionFullDTO toVersionFullDTOWithStats(Version version) {
        List<Inference> inferences = inferenceRepository.findByVersion_Id(version.getId());
        return new VersionFullDTO(version, maxMap50(inferences), inferences.size());
    }

    private VersionStatsDTO toVersionStatsDTO(Version version) {
        List<Inference> inferences = inferenceRepository.findByVersion_Id(version.getId());
        return new VersionStatsDTO(
                version.getId(),
                version.getUser() != null ? version.getUser().getId() : null,
                version.getName(),
                version.getArchitecture(),
                version.getBackbone(),
                version.getNrParameters(),
                version.getInputSize(),
                version.getTrainingDataset(),
                version.getEpochs(),
                version.getBatchSize(),
                version.getTechnicalInfo(),
                maxMap50(inferences),
                inferences.size(),
                averageMap50(inferences),
                averageFps(inferences),
                averagePrecision(inferences),
                version.getCreatedAt()
        );
    }

    private Float maxMap50(List<Inference> inferences) {
        return inferences.stream()
                .map(Inference::getMap50)
                .filter(Objects::nonNull)
                .max(Float::compareTo)
                .orElse(null);
    }

    private Float averageMap50(List<Inference> inferences) {
        return average(inferences.stream().map(Inference::getMap50).toList());
    }

    private Float averageFps(List<Inference> inferences) {
        return average(inferences.stream().map(Inference::getFps).toList());
    }

    private Float averagePrecision(List<Inference> inferences) {
        return average(inferences.stream().map(Inference::getPrecision).toList());
    }

    private Float average(List<Float> values) {
        List<Float> presentValues = values.stream()
                .filter(Objects::nonNull)
                .toList();
        if (presentValues.isEmpty()) {
            return null;
        }

        double sum = presentValues.stream()
                .mapToDouble(Float::doubleValue)
                .sum();
        return (float) (sum / presentValues.size());
    }

    private String getVersionName(Inference inference) {
        return inference.getVersion() != null ? inference.getVersion().getName() : null;
    }

    private String getVersionNameUsername(Inference inference) {
        if (inference.getVersion() == null) return null;

        String versionName = inference.getVersion().getName();
        String username = inference.getVersion().getUser().getUsername();

        return versionName + " (" + username + ")";
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

}
