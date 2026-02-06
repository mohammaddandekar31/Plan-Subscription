package com.example.addsystem.service;

import com.example.addsystem.model.AdditionalFeature;
import com.example.addsystem.repository.AdditionalFeatureRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdditionalFeatureService {

    private final AdditionalFeatureRepository repository;

    public AdditionalFeatureService(AdditionalFeatureRepository repository) {
        this.repository = repository;
    }

    public AdditionalFeature add(String name) {
        return repository.save(new AdditionalFeature(name));
    }

    public List<AdditionalFeature> getAll() {
        return repository.findAll();
    }

    public AdditionalFeature getById(Long id) {
        return repository.findById(id).orElseThrow();
    }
}
