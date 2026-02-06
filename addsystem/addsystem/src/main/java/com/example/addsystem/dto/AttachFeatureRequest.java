package com.example.addsystem.dto;

import java.util.List;

public class AttachFeatureRequest {
    private List<Long> featureIds;
    private List<Long> additionalFeatureIds;

    public List<Long> getFeatureIds() { return featureIds; }
    public void setFeatureIds(List<Long> featureIds) { this.featureIds = featureIds; }

    public List<Long> getAdditionalFeatureIds() { return additionalFeatureIds; }
    public void setAdditionalFeatureIds(List<Long> additionalFeatureIds) { this.additionalFeatureIds = additionalFeatureIds; }
}
