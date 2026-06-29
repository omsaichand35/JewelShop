package com.maisonluxe.backend.controller;

import com.maisonluxe.backend.model.CommodityRates;
import com.maisonluxe.backend.repository.CommodityRatesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/rates")
@CrossOrigin(origins = "*")
public class CommodityRatesController {

    private final CommodityRatesRepository ratesRepository;

    @Autowired
    public CommodityRatesController(CommodityRatesRepository ratesRepository) {
        this.ratesRepository = ratesRepository;
    }

    @GetMapping
    public ResponseEntity<CommodityRates> getRates() {
        // Find by primary key 'current_rates' or return a default
        CommodityRates rates = ratesRepository.findById("current_rates")
                .orElseGet(() -> {
                    CommodityRates defaultRates = new CommodityRates();
                    defaultRates.setId("current_rates");
                    defaultRates.setGold(new java.math.BigDecimal("78.50"));
                    defaultRates.setSilver(new java.math.BigDecimal("1.25"));
                    defaultRates.setPlatinum(new java.math.BigDecimal("42.80"));
                    defaultRates.setDiamond(new java.math.BigDecimal("3500.00"));
                    defaultRates.setEmerald(new java.math.BigDecimal("1800.00"));
                    defaultRates.setSapphire(new java.math.BigDecimal("1500.00"));
                    defaultRates.setRuby(new java.math.BigDecimal("2200.00"));
                    defaultRates.setLastUpdated(LocalDateTime.now());
                    return ratesRepository.save(defaultRates);
                });
        return ResponseEntity.ok(rates);
    }

    @PostMapping
    public ResponseEntity<CommodityRates> updateRates(@RequestBody CommodityRates newRates) {
        newRates.setId("current_rates");
        newRates.setLastUpdated(LocalDateTime.now());
        CommodityRates saved = ratesRepository.save(newRates);
        return ResponseEntity.ok(saved);
    }
}
