package com.example.addsystem.dto;

public class FeatureResponse {

    private Long id;
    private String name;

    public FeatureResponse(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
