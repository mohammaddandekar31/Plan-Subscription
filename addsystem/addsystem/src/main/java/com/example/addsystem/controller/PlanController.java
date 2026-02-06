package com.example.addsystem.controller;

import com.example.addsystem.model.Plan;
import com.example.addsystem.model.SystemEntity;
import com.example.addsystem.repository.PlanRepository;
import com.example.addsystem.service.SystemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.addsystem.dto.AddPlanRequest;
import com.example.addsystem.service.PlanService;
import com.example.addsystem.dto.UpdatePlanRequest;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin
public class PlanController {

    private final PlanService planService;

    public PlanController(PlanService planService) {
        this.planService = planService;
    }

    @PostMapping("/add")
    public Plan addPlan(@RequestBody AddPlanRequest request) {
        return planService.addPlan(request);
    }

    @GetMapping("/get")
    public List<Plan> getAllPlans() {
        return planService.getAllPlans();
    }

    @PutMapping("/{id}")
    public Plan updatePlan(
            @PathVariable Long id,
            @RequestBody AddPlanRequest request
    ) {
        return planService.updatePlan(id, request);
    }

    @DeleteMapping("/{id}")
    public void deletePlan(@PathVariable Long id) {
        planService.deletePlan(id);
    }

    // ✅ REQUIRED for branch dropdown
    @GetMapping("/branches")
    public List<Integer> getBranches() {
        return List.of(1, 3, 5);
    }
}

