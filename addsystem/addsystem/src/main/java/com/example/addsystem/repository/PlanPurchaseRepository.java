package com.example.addsystem.repository;

import com.example.addsystem.model.PlanPurchase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PlanPurchaseRepository extends JpaRepository<PlanPurchase, Long> {
    Optional<PlanPurchase> findByReceiptId(String receiptId);
}
