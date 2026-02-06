package com.example.addsystem.service;

import com.example.addsystem.dto.AddPlanRequest;
import com.example.addsystem.dto.UpdatePlanRequest;
import com.example.addsystem.model.Plan;
import com.example.addsystem.model.SystemEntity;
import com.example.addsystem.repository.PlanRepository;
import com.example.addsystem.repository.SystemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlanService {

    private final PlanRepository planRepository;
    private final SystemRepository systemRepository;

    public PlanService(
            PlanRepository planRepository,
            SystemRepository systemRepository
    ) {
        this.planRepository = planRepository;
        this.systemRepository = systemRepository;
    }

    public Plan addPlan(AddPlanRequest request) {

        Plan plan = new Plan();
        plan.setName(request.getName());
        plan.setActualPrice(request.getActualPrice());
        plan.setOfferPrice(request.getOfferPrice());
        plan.setBranches(request.getBranchType());

        if (request.getSystemIds() != null && !request.getSystemIds().isEmpty()) {
            List<SystemEntity> systems =
                    systemRepository.findAllById(request.getSystemIds());
            plan.setSystems(systems);
        }

        return planRepository.save(plan);
    }

    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }

    public Plan updatePlan(Long id, AddPlanRequest request) {

        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found"));

        plan.setName(request.getName());
        plan.setActualPrice(request.getActualPrice());
        plan.setOfferPrice(request.getOfferPrice());
        plan.setBranches(request.getBranchType());

        if (request.getSystemIds() != null) {
            List<SystemEntity> systems =
                    systemRepository.findAllById(request.getSystemIds());
            plan.setSystems(systems);
        }

        return planRepository.save(plan);
    }

    public void deletePlan(Long id) {
        planRepository.deleteById(id);
    }
}