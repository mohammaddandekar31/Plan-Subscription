package com.example.addsystem.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "systems")
public class SystemEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(nullable = false)
    private String name;

    // ================= FEATURES =================
    @ManyToMany
    @JoinTable(
        name = "system_features",
        joinColumns = @JoinColumn(name = "system_id"),
        inverseJoinColumns = @JoinColumn(name = "feature_id")
    )
    private List<Feature> features = new ArrayList<>();

    // ================= ADDITIONAL FEATURES =================
    @ManyToMany
    @JoinTable(
        name = "system_additional_features",
        joinColumns = @JoinColumn(name = "system_id"),
        inverseJoinColumns = @JoinColumn(name = "additional_feature_id")
    )
    private List<AdditionalFeature> additionalFeatures = new ArrayList<>();

    // ================= GETTERS & SETTERS =================
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public List<Feature> getFeatures() {
        return features;
    }

    public List<AdditionalFeature> getAdditionalFeatures() {
        return additionalFeatures;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setFeatures(List<Feature> features) {
        this.features = features;
    }

    public void setAdditionalFeatures(List<AdditionalFeature> additionalFeatures) {
        this.additionalFeatures = additionalFeatures;
    }
}
