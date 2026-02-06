package com.example.addsystem.controller;

import com.example.addsystem.model.Feature;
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
@RequestMapping("/api/feature")
public class FeatureController {

    @Autowired
    private SystemService systemService;

    @PostMapping("/add")
    public Feature addFeature(@RequestBody Feature feature) {
        return systemService.addFeature(feature.getName());
    }

    @GetMapping("/get")
    public List<Feature> getAllFeatures() {
        return systemService.getAllFeatures();
    }

    @GetMapping("/get/{id}")
    public Feature getFeatureById(@PathVariable Long id) {
        return systemService.getFeature(id);
    }

    @DeleteMapping("/delete/{id}")
    public void deleteFeature(@PathVariable Long id) {
        systemService.deleteFeature(id);
    }

}
