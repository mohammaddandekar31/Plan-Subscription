package com.example.addsystem.dto;

public class DurationOptionResponse {
    private Integer months;
    private Integer discountPercent;

    public DurationOptionResponse() {
    }

    public DurationOptionResponse(Integer months, Integer discountPercent) {
        this.months = months;
        this.discountPercent = discountPercent;
    }

    public Integer getMonths() {
        return months;
    }

    public void setMonths(Integer months) {
        this.months = months;
    }

    public Integer getDiscountPercent() {
        return discountPercent;
    }

    public void setDiscountPercent(Integer discountPercent) {
        this.discountPercent = discountPercent;
    }
}
