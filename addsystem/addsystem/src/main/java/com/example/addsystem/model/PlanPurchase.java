package com.example.addsystem.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "plan_purchase")
public class PlanPurchase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String receiptId;

    @Column(nullable = false)
    private Long planId;

    @Column(nullable = false)
    private String planName;

    @Column(nullable = false)
    private Integer months;

    @Column(nullable = false)
    private Double baseMonthlyPrice;

    @Column(nullable = false)
    private Integer discountPercent;

    @Column(nullable = false)
    private Double originalPrice;

    @Column(nullable = false)
    private Double durationDiscount;

    @Column(nullable = false)
    private Double discountedPrice;

    @Column(nullable = false)
    private Integer gstPercent;

    @Column(nullable = false)
    private Double gstAmount;

    @Column(nullable = false)
    private Double totalPayable;

    @Column(nullable = false)
    private String paymentMode;

    @Column(nullable = false)
    private String transactionId;

    @Column(nullable = false)
    private LocalDateTime purchasedAt;

    public Long getId() {
        return id;
    }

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

    public Double getBaseMonthlyPrice() {
        return baseMonthlyPrice;
    }

    public void setBaseMonthlyPrice(Double baseMonthlyPrice) {
        this.baseMonthlyPrice = baseMonthlyPrice;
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
}
