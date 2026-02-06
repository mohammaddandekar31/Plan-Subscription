package com.example.addsystem.repository;

import com.example.addsystem.model.SystemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SystemRepository extends JpaRepository<SystemEntity, Long> {}
