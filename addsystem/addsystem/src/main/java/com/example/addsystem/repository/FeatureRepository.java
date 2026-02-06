package com.example.addsystem.repository;

import com.example.addsystem.model.Feature;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeatureRepository extends JpaRepository<Feature, Long> {}
