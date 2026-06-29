package com.maisonluxe.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "JewelryItems")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class JewelryItem {

    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false, precision = 18, scale = 2)
    private BigDecimal price;

    @Column(columnDefinition = "NVARCHAR(MAX)", nullable = false)
    private String image;

    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String description;

    @Column(nullable = false)
    private String metal;

    @Column(nullable = false)
    private String gemstone;

    @Column(nullable = false, precision = 10, scale = 4)
    private BigDecimal carats;

    // Flattened Specification block
    @Column(name = "spec_metal")
    private String specMetal;

    @Column(name = "spec_stone")
    private String specStone;

    @Column(name = "spec_clarity")
    private String specClarity;

    @Column(name = "spec_color")
    private String specColor;

    @Column(name = "spec_sku")
    private String specSku;

    // Dynamic Pricing fields
    @Column(name = "use_dynamic_pricing", nullable = false)
    private boolean useDynamicPricing = true;

    @Column(name = "metal_type")
    private String metalType; // "gold", "silver", "platinum", "none"

    @Column(name = "metal_grams", precision = 10, scale = 4)
    private BigDecimal metalGrams;

    @Column(name = "gem_type")
    private String gemType; // "diamond", "emerald", "sapphire", "ruby", "none"

    @Column(name = "gem_carats", precision = 10, scale = 4)
    private BigDecimal gemCarats;

    @Column(name = "making_charges", precision = 18, scale = 2)
    private BigDecimal makingCharges;

    // Extra Custom specifications
    private String purity;
    
    @Column(name = "weight_grams", precision = 10, scale = 4)
    private BigDecimal weightGrams;

    @Column(name = "stone_details", columnDefinition = "NVARCHAR(MAX)")
    private String stoneDetails;

    private String occasion;
    private String size;

    @Column(nullable = false)
    private boolean availability = true;
}
