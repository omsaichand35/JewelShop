package com.maisonluxe.backend.repository;

import com.maisonluxe.backend.model.CommodityRates;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CommodityRatesRepository extends JpaRepository<CommodityRates, String> {
}
