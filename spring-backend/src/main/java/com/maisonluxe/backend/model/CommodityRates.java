package com.maisonluxe.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "CommodityRates")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommodityRates {

    @Id
    private String id = "current_rates";

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal gold;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal silver;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal platinum;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal diamond;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal emerald;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal sapphire;

    @Column(nullable = false, precision = 18, scale = 4)
    private BigDecimal ruby;

    @Column(name = "last_updated", nullable = false)
    private LocalDateTime lastUpdated = LocalDateTime.now();
}
