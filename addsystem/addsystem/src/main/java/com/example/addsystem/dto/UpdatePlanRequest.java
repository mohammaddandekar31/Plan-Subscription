package com.example.addsystem.dto;

import java.util.List;

public class UpdatePlanRequest {

    private String name;
    private Double actualPrice;
    private Double offerPrice;
    private Integer branches;
    private List<Long> systemIds;

    public String getName() {
        return name;
    }

    public Double getActualPrice() {
        return actualPrice;
    }

    public Double getOfferPrice() {
        return offerPrice;
    }

    public Integer getBranches() {
        return branches;
    }

    public List<Long> getSystemIds() {
        return systemIds;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setActualPrice(Double actualPrice) {
        this.actualPrice = actualPrice;
    }

    public void setOfferPrice(Double offerPrice) {
        this.offerPrice = offerPrice;
    }

    public void setBranches(Integer branches) {
        this.branches = branches;
    }

    public void setSystemIds(List<Long> systemIds) {
        this.systemIds = systemIds;
    }
}
