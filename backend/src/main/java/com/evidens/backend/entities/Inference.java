package com.evidens.backend.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UuidGenerator;
import org.hibernate.type.SqlTypes;

import java.io.Serial;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "inferences")
public class Inference implements Serializable {
    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue
    @UuidGenerator
    @JdbcTypeCode(SqlTypes.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "version_id")
    private Version version;

    @Column(name = "inference_input", nullable = false)
    private String inferenceInput;

    @Column(name = "map50")
    private Float map50;

    @Column(name = "map50_95")
    private Float map50_95;

    @Column(name = "fps")
    private Float fps;

    @Column(name = "precision")
    private Float precision;

    @Column(name = "recall")
    private Float recall;

    @Column(name = "inference_time")
    private Float inferenceTime;

    @Column(name = "observations")
    private String observations;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    public Inference(Version version, String inferenceInput) {
        this.version = version;
        this.inferenceInput = inferenceInput;
    }

}
