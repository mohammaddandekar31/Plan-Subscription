package com.example.addsystem.dto;

public class PricingSummaryResponse {
    private Long planId;
    private String planName;
    private Double baseMonthlyPrice;
    private Integer months;
    private Integer discountPercent;
    private Double originalPrice;
    private Double durationDiscount;
    private Double discountedPrice;
    private Integer gstPercent;
    private Double gstAmount;
    private Double totalPayable;

    public Long getPlanId() {
        return planId;
    }

    public void setPlanId(Long planId) {
        this.planId = planId;
    }

    public String getPlanName() {
        return planName;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public Double getBaseMonthlyPrice() {
        return baseMonthlyPrice;
    }

    public void setBaseMonthlyPrice(Double baseMonthlyPrice) {
        this.baseMonthlyPrice = baseMonthlyPrice;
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

    public Double getOriginalPrice() {
        return originalPrice;
    }

    public void setOriginalPrice(Double originalPrice) {
        this.originalPrice = originalPrice;
    }

    public Double getDurationDiscount() {
        return durationDiscount;
    }

    public void setDurationDiscount(Double durationDiscount) {
        this.durationDiscount = durationDiscount;
    }

    public Double getDiscountedPrice() {
        return discountedPrice;
    }

    public void setDiscountedPrice(Double discountedPrice) {
        this.discountedPrice = discountedPrice;
    }

    public Integer getGstPercent() {
        return gstPercent;
    }

    public void setGstPercent(Integer gstPercent) {
        this.gstPercent = gstPercent;
    }

    public Double getGstAmount() {
        return gstAmount;
    }

    public void setGstAmount(Double gstAmount) {
        this.gstAmount = gstAmount;
    }

    public Double getTotalPayable() {
        return totalPayable;
    }

    public void setTotalPayable(Double totalPayable) {
        this.totalPayable = totalPayable;
    }
}
