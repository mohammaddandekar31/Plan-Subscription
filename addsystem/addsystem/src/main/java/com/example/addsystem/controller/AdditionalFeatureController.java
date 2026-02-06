package com.example.addsystem.controller;

import com.example.addsystem.model.AdditionalFeature;
import com.example.addsystem.service.SystemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(
    origins = "http://localhost:5173",
    allowedHeaders = "*",
    methods = { RequestMethod.GET, RequestMethod.OPTIONS }
)   
@RestController
@RequestMapping("/api/additional-feature")
public class AdditionalFeatureController {

    @Autowired
    private SystemService systemService;

    // ADD additional feature
    @PostMapping("/add")
    public AdditionalFeature addAdditionalFeature(
            @RequestBody AdditionalFeature feature) {
        return systemService.addAdditionalFeature(feature.getName());
    }

    // GET all additional features
    @GetMapping("/get")
    public List<AdditionalFeature> getAllAdditionalFeatures() {
        return systemService.getAllAdditionalFeatures();
    }

    // GET additional feature by ID
    @GetMapping("/get/{id}")
    public AdditionalFeature getAdditionalFeatureById(
            @PathVariable Long id) {
        return systemService.getAdditionalFeature(id);
    }

    // ✅ DELETE additional feature
    @DeleteMapping("/delete/{id}")
    public void deleteAdditionalFeature(@PathVariable Long id) {
        systemService.deleteAdditionalFeature(id);
    }
}
