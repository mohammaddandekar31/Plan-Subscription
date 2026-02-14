package com.example.addsystem.service;

import com.example.addsystem.dto.PlanPurchaseRequest;
import com.example.addsystem.dto.PlanPurchaseResponse;
import com.example.addsystem.dto.PricingSummaryResponse;
import com.example.addsystem.dto.DurationOptionResponse;
import com.example.addsystem.dto.UserPlanResponse;
import com.example.addsystem.model.Plan;
import com.example.addsystem.model.PlanPurchase;
import com.example.addsystem.model.SystemEntity;
import com.example.addsystem.repository.PlanPurchaseRepository;
import com.example.addsystem.repository.PlanRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
public class UserSubscriptionService {

    private static final int GST_PERCENT = 18;
    private static final Map<Integer, Integer> DURATION_DISCOUNT = Map.of(
            3, 0,
            6, 10,
            12, 20,
            24, 30,
            48, 40,
            60, 50
    );

    private final PlanRepository planRepository;
    private final PlanPurchaseRepository planPurchaseRepository;

    public UserSubscriptionService(
            PlanRepository planRepository,
            PlanPurchaseRepository planPurchaseRepository
    ) {
        this.planRepository = planRepository;
        this.planPurchaseRepository = planPurchaseRepository;
    }

    public List<UserPlanResponse> getUserPlans() {
        return planRepository.findAll().stream().map(this::toUserPlanResponse).toList();
    }

    public List<DurationOptionResponse> getDurationOptions() {
        return DURATION_DISCOUNT.entrySet().stream()
                .map(entry -> new DurationOptionResponse(entry.getKey(), entry.getValue()))
                .sorted((left, right) -> left.getMonths().compareTo(right.getMonths()))
                .toList();
    }

    public PricingSummaryResponse getPricingSummary(Long planId, Integer months) {
        Plan plan = findPlan(planId);
        int discountPercent = resolveDiscount(months);
        BigDecimal monthlyPrice = resolveMonthlyPrice(plan);
        BigDecimal originalPrice = monthlyPrice.multiply(BigDecimal.valueOf(months));
        BigDecimal durationDiscount = percentageOf(originalPrice, discountPercent);
        BigDecimal discountedPrice = originalPrice.subtract(durationDiscount);
        BigDecimal gstAmount = percentageOf(discountedPrice, GST_PERCENT);
        BigDecimal totalPayable = discountedPrice.add(gstAmount);

        return toPricingSummary(
                plan.getId(),
                plan.getName(),
                monthlyPrice,
                months,
                discountPercent,
                originalPrice,
                durationDiscount,
                discountedPrice,
                gstAmount,
                totalPayable
        );
    }

    public PlanPurchaseResponse purchasePlan(PlanPurchaseRequest request) {
        Plan plan = findPlan(request.getPlanId());
        PricingSummaryResponse pricing = getPricingSummary(request.getPlanId(), request.getMonths());

        PlanPurchase purchase = new PlanPurchase();
        purchase.setReceiptId(generateReceiptId());
        purchase.setPlanId(plan.getId());
        purchase.setPlanName(plan.getName());
        purchase.setMonths(request.getMonths());
        purchase.setBaseMonthlyPrice(pricing.getBaseMonthlyPrice());
        purchase.setDiscountPercent(pricing.getDiscountPercent());
        purchase.setOriginalPrice(pricing.getOriginalPrice());
        purchase.setDurationDiscount(pricing.getDurationDiscount());
        purchase.setDiscountedPrice(pricing.getDiscountedPrice());
        purchase.setGstPercent(pricing.getGstPercent());
        purchase.setGstAmount(pricing.getGstAmount());
        purchase.setTotalPayable(pricing.getTotalPayable());
        purchase.setPaymentMode(request.getPaymentMode().trim());
        purchase.setTransactionId(request.getTransactionId().trim());
        purchase.setPurchasedAt(LocalDateTime.now());

        PlanPurchase saved = planPurchaseRepository.save(purchase);
        return toPlanPurchaseResponse(saved);
    }

    public PlanPurchaseResponse getPurchaseByReceipt(String receiptId) {
        PlanPurchase purchase = planPurchaseRepository.findByReceiptId(receiptId)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Receipt not found"));
        return toPlanPurchaseResponse(purchase);
    }

    private UserPlanResponse toUserPlanResponse(Plan plan) {
        UserPlanResponse response = new UserPlanResponse();
        response.setId(plan.getId());
        response.setName(plan.getName());
        response.setActualPrice(plan.getActualPrice());
        response.setOfferPrice(plan.getOfferPrice());
        response.setBranches(plan.getBranches());
        response.setSystems(
                plan.getSystems().stream().map(SystemEntity::getName).toList()
        );
        return response;
    }

    private PlanPurchaseResponse toPlanPurchaseResponse(PlanPurchase purchase) {
        PlanPurchaseResponse response = new PlanPurchaseResponse();
        response.setReceiptId(purchase.getReceiptId());
        response.setPlanId(purchase.getPlanId());
        response.setPlanName(purchase.getPlanName());
        response.setMonths(purchase.getMonths());
        response.setPaymentMode(purchase.getPaymentMode());
        response.setTransactionId(purchase.getTransactionId());
        response.setPurchasedAt(purchase.getPurchasedAt());

        PricingSummaryResponse pricing = new PricingSummaryResponse();
        pricing.setPlanId(purchase.getPlanId());
        pricing.setPlanName(purchase.getPlanName());
        pricing.setBaseMonthlyPrice(purchase.getBaseMonthlyPrice());
        pricing.setMonths(purchase.getMonths());
        pricing.setDiscountPercent(purchase.getDiscountPercent());
        pricing.setOriginalPrice(purchase.getOriginalPrice());
        pricing.setDurationDiscount(purchase.getDurationDiscount());
        pricing.setDiscountedPrice(purchase.getDiscountedPrice());
        pricing.setGstPercent(purchase.getGstPercent());
        pricing.setGstAmount(purchase.getGstAmount());
        pricing.setTotalPayable(purchase.getTotalPayable());
        response.setPricing(pricing);

        return response;
    }

    private PricingSummaryResponse toPricingSummary(
            Long planId,
            String planName,
            BigDecimal monthlyPrice,
            Integer months,
            Integer discountPercent,
            BigDecimal originalPrice,
            BigDecimal durationDiscount,
            BigDecimal discountedPrice,
            BigDecimal gstAmount,
            BigDecimal totalPayable
    ) {
        PricingSummaryResponse response = new PricingSummaryResponse();
        response.setPlanId(planId);
        response.setPlanName(planName);
        response.setBaseMonthlyPrice(monthlyPrice.doubleValue());
        response.setMonths(months);
        response.setDiscountPercent(discountPercent);
        response.setOriginalPrice(originalPrice.doubleValue());
        response.setDurationDiscount(durationDiscount.doubleValue());
        response.setDiscountedPrice(discountedPrice.doubleValue());
        response.setGstPercent(GST_PERCENT);
        response.setGstAmount(gstAmount.doubleValue());
        response.setTotalPayable(totalPayable.doubleValue());
        return response;
    }

    private Plan findPlan(Long planId) {
        return planRepository.findById(planId)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Plan not found"));
    }

    private int resolveDiscount(Integer months) {
        Integer discount = DURATION_DISCOUNT.get(months);
        if (discount == null) {
            throw new ResponseStatusException(
                    BAD_REQUEST,
                    "Unsupported duration. Allowed: 3, 6, 12, 24, 48, 60 months"
            );
        }
        return discount;
    }

    private BigDecimal resolveMonthlyPrice(Plan plan) {
        Double price = plan.getOfferPrice() != null && plan.getOfferPrice() > 0
                ? plan.getOfferPrice()
                : plan.getActualPrice();
        if (price == null || price <= 0) {
            throw new ResponseStatusException(BAD_REQUEST, "Plan price is not configured correctly");
        }
        return round2(BigDecimal.valueOf(price));
    }

    private BigDecimal percentageOf(BigDecimal base, int percent) {
        return round2(base.multiply(BigDecimal.valueOf(percent))
                .divide(BigDecimal.valueOf(100), 4, RoundingMode.HALF_UP));
    }

    private BigDecimal round2(BigDecimal value) {
        return value.setScale(2, RoundingMode.HALF_UP);
    }

    private String generateReceiptId() {
        return "RCP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
