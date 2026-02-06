package com.example.addsystem.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class SystemDetailsResponse {

    private Long id;
    private String name;
    private List<FeatureResponse> features;
    private List<FeatureResponse> additionalFeatures;

    public SystemDetailsResponse() {}

    public SystemDetailsResponse(
            Long id,
            String name,
            List<FeatureResponse> features,
            List<FeatureResponse> additionalFeatures) {
        this.id = id;
        this.name = name;
        this.features = features;
        this.additionalFeatures = additionalFeatures;
    }

    public Long getId() { return id; }
    public String getName() { return name; }

    public List<FeatureResponse> getFeatures() { return features; }
    public List<FeatureResponse> getAdditionalFeatures() { return additionalFeatures; }
}
