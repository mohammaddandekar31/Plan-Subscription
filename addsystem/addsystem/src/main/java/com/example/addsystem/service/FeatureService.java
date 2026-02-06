package com.example.addsystem.service;

import com.example.addsystem.model.Feature;
import com.example.addsystem.repository.FeatureRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeatureService {

    private final FeatureRepository repository;

    public FeatureService(FeatureRepository repository) {
        this.repository = repository;
    }

    public Feature addFeature(String name) {
        return repository.save(new Feature(name));
    }

    public List<Feature> getAll() {
        return repository.findAll();
    }

    public Feature getById(Long id) {
        return repository.findById(id).orElseThrow();
    }
}
