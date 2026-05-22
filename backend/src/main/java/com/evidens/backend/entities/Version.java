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
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "versions")
public class Version implements Serializable {
    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue
    @UuidGenerator
    @JdbcTypeCode(SqlTypes.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "architecture", nullable = false)
    private String architecture;

    @Column(name = "backbone", nullable = false)
    private String backbone;

    @Column(name = "nr_parameters")
    private Float nrParameters;

    @Column(name = "input_size")
    private String inputSize;

    @Column(name = "training_dataset")
    private String trainingDataset;

    @Column(name = "epochs")
    private Integer epochs;

    @Column(name = "batch_size")
    private Integer batchSize;

    @Column(name = "technical_info")
    private String technicalInfo;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "version", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Inference> inferences = new HashSet<>();

    public Version(User user, String name, String architecture, String backbone) {
        this.user = user;
        this.name = name;
        this.architecture = architecture;
        this.backbone = backbone;
    }

}
