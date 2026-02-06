package com.example.addsystem.dto;

import java.util.List;   // 🔥 THIS WAS MISSING

public class AddSystemRequest {

    private String name;

    private List<Long> featureIds;
    private List<Long> additionalFeatureIds;

    // ===== GETTERS =====
    public String getName() {
        return name;
    }

    public List<Long> getFeatureIds() {
        return featureIds;
    }

    public List<Long> getAdditionalFeatureIds() {
        return additionalFeatureIds;
    }

    // ===== SETTERS =====
    public void setName(String name) {
        this.name = name;
    }

    public void setFeatureIds(List<Long> featureIds) {
        this.featureIds = featureIds;
    }

    public void setAdditionalFeatureIds(List<Long> additionalFeatureIds) {
        this.additionalFeatureIds = additionalFeatureIds;
    }
}
