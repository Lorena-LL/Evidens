package com.evidens.backend.controllers;

import com.evidens.backend.dtos.VersionCreateDTO;
import com.evidens.backend.dtos.VersionFullDTO;
import com.evidens.backend.dtos.VersionStatsDTO;
import com.evidens.backend.dtos.UserVersionStatsDTO;
import com.evidens.backend.services.VersionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/versions")
@CrossOrigin
public class VersionController {

    private final VersionService versionService;

    public VersionController(VersionService versionService){
        this.versionService = versionService;
    }

    @GetMapping
    public ResponseEntity<List<VersionFullDTO>> getAllVersions() {
        return ResponseEntity.ok(versionService.findAllVersions());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<VersionFullDTO>> getVersionsByUserId(@PathVariable UUID userId){
        return ResponseEntity.ok(versionService.findVersionsByUserId(userId));
    }

    @GetMapping("/user/{userId}/versions-stats")
    public ResponseEntity<List<VersionStatsDTO>> getVersionsStatsByUserId(@PathVariable UUID userId) {
        return ResponseEntity.ok(versionService.getVersionsStatsByUserId(userId));
    }

    @GetMapping("/versions-stats")
    public ResponseEntity<List<VersionStatsDTO>> getAllVersionsStats() {
        return ResponseEntity.ok(versionService.getAllVersionsStats());
    }

    @GetMapping("/user/{userId}/stats")
    public ResponseEntity<UserVersionStatsDTO> getStatsByUserId(@PathVariable UUID userId) {
        return ResponseEntity.ok(versionService.getStatsByUserId(userId));
    }

    @GetMapping("/stats")
    public ResponseEntity<UserVersionStatsDTO> getGlobalStats() {
        return ResponseEntity.ok(versionService.getGlobalStats());
    }

    @PostMapping
    public ResponseEntity<VersionFullDTO> createVersion(@RequestBody VersionCreateDTO versionCreateDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(versionService.createVersion(versionCreateDTO));
    }

}
