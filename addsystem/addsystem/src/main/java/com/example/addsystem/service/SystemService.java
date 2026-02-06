package com.example.addsystem.service;

import com.example.addsystem.dto.AddSystemRequest;
import com.example.addsystem.model.AdditionalFeature;
import com.example.addsystem.model.Feature;
import com.example.addsystem.model.SystemEntity;
import com.example.addsystem.repository.AdditionalFeatureRepository;
import com.example.addsystem.repository.FeatureRepository;
import com.example.addsystem.repository.SystemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SystemService {

    private final SystemRepository systemRepository;
    private final FeatureRepository featureRepository;
    private final AdditionalFeatureRepository additionalFeatureRepository;

    @Autowired
    public SystemService(SystemRepository systemRepository,
            FeatureRepository featureRepository,
            AdditionalFeatureRepository additionalFeatureRepository) {
        this.systemRepository = systemRepository;
        this.featureRepository = featureRepository;
        this.additionalFeatureRepository = additionalFeatureRepository;
    }

    // =================== System Operations ===================
    public SystemEntity createSystem(AddSystemRequest request) {

        SystemEntity system = new SystemEntity();
        system.setName(request.getName());

        // ✅ ADD THIS (DO NOT REMOVE ANY OTHER CODE IN FILE)

        if (request.getFeatureIds() != null && !request.getFeatureIds().isEmpty()) {
            List<Feature> features = featureRepository.findAllById(request.getFeatureIds());
            system.setFeatures(features);
        }

        if (request.getAdditionalFeatureIds() != null
                && !request.getAdditionalFeatureIds().isEmpty()) {

            List<AdditionalFeature> additionalFeatures = additionalFeatureRepository.findAllById(
                    request.getAdditionalFeatureIds());
            system.setAdditionalFeatures(additionalFeatures);
        }

        // ✅ THIS SINGLE SAVE WILL NOW POPULATE JOIN TABLES
        return systemRepository.save(system);
    }

    public List<SystemEntity> getAllSystems() {
        return systemRepository.findAll();
    }

    public SystemEntity getSystem(Long id) {
        return systemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("System not found"));
    }

    // Fetch multiple systems by IDs (for Plan)
    public List<SystemEntity> getAllSystemsByIds(List<Long> ids) {
        return systemRepository.findAllById(ids);
    }

    // =================== Feature Operations ===================
    public Feature addFeature(String name) {
        Feature feature = new Feature(name); // Use constructor
        return featureRepository.save(feature);
    }

    public List<Feature> getAllFeatures() {
        return featureRepository.findAll();
    }

    public Feature getFeature(Long id) {
        return featureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Feature not found"));
    }

    // =================== Additional Feature Operations ===================
    public AdditionalFeature addAdditionalFeature(String name) {
        AdditionalFeature feature = new AdditionalFeature(name); // Use constructor
        return additionalFeatureRepository.save(feature);
    }

    public List<AdditionalFeature> getAllAdditionalFeatures() {
        return additionalFeatureRepository.findAll();
    }

    public AdditionalFeature getAdditionalFeature(Long id) {
        return additionalFeatureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Additional Feature not found"));
    }

    // =================== Attach Features to System ===================
    public SystemEntity attachFeatures(Long systemId, List<Long> featureIds, List<Long> additionalFeatureIds) {
        SystemEntity system = systemRepository.findById(systemId)
                .orElseThrow(() -> new RuntimeException("System not found"));

        if (featureIds != null && !featureIds.isEmpty()) {
            List<Feature> features = featureRepository.findAllById(featureIds);
            system.setFeatures(features);
        }

        if (additionalFeatureIds != null && !additionalFeatureIds.isEmpty()) {
            List<AdditionalFeature> additionalFeatures = additionalFeatureRepository.findAllById(additionalFeatureIds);
            system.setAdditionalFeatures(additionalFeatures);
        }

        return systemRepository.save(system);
    }

    // =================== Delete Operations ===================

    public void deleteFeature(Long id) {
        featureRepository.deleteById(id);
    }

    public void deleteAdditionalFeature(Long id) {
        additionalFeatureRepository.deleteById(id);
    }

    public void deleteSystem(Long id) {

        SystemEntity system = systemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("System not found"));

        // 🔥 clear relations first
        system.getFeatures().clear();
        system.getAdditionalFeatures().clear();

        systemRepository.save(system);

        // 🔥 now delete system
        systemRepository.delete(system);
    }

    // =================== Update/Edit Operations ===================

    public SystemEntity updateSystem(Long id, AddSystemRequest request) {

        // 1. Find existing system
        SystemEntity system = systemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("System not found"));

        // 2. Update name
        system.setName(request.getName());

        // 3. Update features
        if (request.getFeatureIds() != null) {
            List<Feature> features = featureRepository.findAllById(request.getFeatureIds());
            system.setFeatures(features);
        }

        // 4. Update additional features
        if (request.getAdditionalFeatureIds() != null) {
            List<AdditionalFeature> additionalFeatures = additionalFeatureRepository.findAllById(
                    request.getAdditionalFeatureIds());
            system.setAdditionalFeatures(additionalFeatures);
        }

        // 5. Save updated system
        return systemRepository.save(system);
    }

}
