package com.example.addsystem.dto;

import java.time.LocalDateTime;

public class PlanPurchaseResponse {
    private String receiptId;
    private Long planId;
    private String planName;
    private Integer months;
    private String paymentMode;
    private String transactionId;
    private LocalDateTime purchasedAt;
    private PricingSummaryResponse pricing;

    public String getReceiptId() {
        return receiptId;
    }

    public void setReceiptId(String receiptId) {
        this.receiptId = receiptId;
    }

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

    public Integer getMonths() {
        return months;
    }

    public void setMonths(Integer months) {
        this.months = months;
    }

    public String getPaymentMode() {
        return paymentMode;
    }

    public void setPaymentMode(String paymentMode) {
        this.paymentMode = paymentMode;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }

    public LocalDateTime getPurchasedAt() {
        return purchasedAt;
    }

    public void setPurchasedAt(LocalDateTime purchasedAt) {
        this.purchasedAt = purchasedAt;
    }

    public PricingSummaryResponse getPricing() {
        return pricing;
    }

    public void setPricing(PricingSummaryResponse pricing) {
        this.pricing = pricing;
    }
}
