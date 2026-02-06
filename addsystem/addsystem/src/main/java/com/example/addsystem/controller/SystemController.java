package com.example.addsystem.controller;

import com.example.addsystem.dto.AddSystemRequest;
import com.example.addsystem.dto.AttachFeatureRequest;
import com.example.addsystem.model.SystemEntity;
import com.example.addsystem.service.SystemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/system")
@CrossOrigin
public class SystemController {

    private final SystemService systemService;

    public SystemController(SystemService systemService) {
        this.systemService = systemService;
    }

    @PostMapping("/add")
    public SystemEntity addSystem(@RequestBody AddSystemRequest request) {
        return systemService.createSystem(request);
    }

    // Get all systems
    @GetMapping("/get")
    public List<SystemEntity> getAllSystems() {
        return systemService.getAllSystems();
    }

    // Get system by ID
    @GetMapping("/get/{id}")
    public SystemEntity getSystemById(@PathVariable Long id) {
        return systemService.getSystem(id);
    }

    // Attach features / additional features to an existing system
    @PostMapping("/{id}/attach-features")
    public SystemEntity attachFeatures(
            @PathVariable Long id,
            @RequestBody AttachFeatureRequest request) {
        return systemService.attachFeatures(
                id,
                request.getFeatureIds(),
                request.getAdditionalFeatureIds());
    }

    @GetMapping("/ping")
    public String ping() {
        System.out.println("PING HIT");
        return "pong";
    }

    @DeleteMapping("/{id}")
    public void deleteSystem(@PathVariable Long id) {
        systemService.deleteSystem(id);
    }

    @PutMapping("/{id}")
    public SystemEntity updateSystem(
            @PathVariable Long id,
            @RequestBody AddSystemRequest request) {
        return systemService.updateSystem(id, request);
    }

}
