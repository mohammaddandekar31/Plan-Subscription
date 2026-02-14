package com.example.addsystem.controller;

import com.example.addsystem.dto.PlanPurchaseRequest;
import com.example.addsystem.dto.PlanPurchaseResponse;
import com.example.addsystem.dto.PricingSummaryResponse;
import com.example.addsystem.dto.DurationOptionResponse;
import com.example.addsystem.dto.UserPlanResponse;
import com.example.addsystem.service.UserSubscriptionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin
public class UserSubscriptionController {

    private final UserSubscriptionService userSubscriptionService;

    public UserSubscriptionController(UserSubscriptionService userSubscriptionService) {
        this.userSubscriptionService = userSubscriptionService;
    }

    @GetMapping("/plans")
    public List<UserPlanResponse> getUserPlans() {
        return userSubscriptionService.getUserPlans();
    }

    @GetMapping("/durations")
    public List<DurationOptionResponse> getDurationOptions() {
        return userSubscriptionService.getDurationOptions();
    }

    @GetMapping("/plans/{planId}/pricing")
    public PricingSummaryResponse getPricingSummary(
            @PathVariable Long planId,
            @RequestParam Integer months
    ) {
        return userSubscriptionService.getPricingSummary(planId, months);
    }

    @PostMapping("/purchases")
    public PlanPurchaseResponse buyPlan(@Valid @RequestBody PlanPurchaseRequest request) {
        return userSubscriptionService.purchasePlan(request);
    }

    @GetMapping("/purchases/{receiptId}")
    public PlanPurchaseResponse getPurchaseByReceipt(@PathVariable String receiptId) {
        return userSubscriptionService.getPurchaseByReceipt(receiptId);
    }
}
