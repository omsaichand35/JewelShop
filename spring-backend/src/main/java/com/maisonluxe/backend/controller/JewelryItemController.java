package com.maisonluxe.backend.controller;

import com.maisonluxe.backend.model.JewelryItem;
import com.maisonluxe.backend.repository.JewelryItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class JewelryItemController {

    private final JewelryItemRepository jewelryItemRepository;

    @Autowired
    public JewelryItemController(JewelryItemRepository jewelryItemRepository) {
        this.jewelryItemRepository = jewelryItemRepository;
    }

    @GetMapping
    public ResponseEntity<List<JewelryItem>> getAllProducts() {
        return ResponseEntity.ok(jewelryItemRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JewelryItem> getProductById(@PathVariable String id) {
        Optional<JewelryItem> item = jewelryItemRepository.findById(id);
        return item.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<JewelryItem> createProduct(@RequestBody JewelryItem product) {
        if (product.getId() == null || product.getId().isEmpty()) {
            product.setId("item-" + System.currentTimeMillis());
        }
        JewelryItem saved = jewelryItemRepository.save(product);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JewelryItem> updateProduct(
            @PathVariable String id, 
            @RequestBody JewelryItem productDetails) {
        Optional<JewelryItem> itemOpt = jewelryItemRepository.findById(id);
        if (itemOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        JewelryItem existing = itemOpt.get();
        existing.setName(productDetails.getName());
        existing.setCategory(productDetails.getCategory());
        existing.setPrice(productDetails.getPrice());
        existing.setImage(productDetails.getImage());
        existing.setDescription(productDetails.getDescription());
        existing.setMetal(productDetails.getMetal());
        existing.setGemstone(productDetails.getGemstone());
        existing.setCarats(productDetails.getCarats());
        existing.setSpecMetal(productDetails.getSpecMetal());
        existing.setSpecStone(productDetails.getSpecStone());
        existing.setSpecClarity(productDetails.getSpecClarity());
        existing.setSpecColor(productDetails.getSpecColor());
        existing.setSpecSku(productDetails.getSpecSku());
        existing.setUseDynamicPricing(productDetails.isUseDynamicPricing());
        existing.setMetalType(productDetails.getMetalType());
        existing.setMetalGrams(productDetails.getMetalGrams());
        existing.setGemType(productDetails.getGemType());
        existing.setGemCarats(productDetails.getGemCarats());
        existing.setMakingCharges(productDetails.getMakingCharges());
        existing.setPurity(productDetails.getPurity());
        existing.setWeightGrams(productDetails.getWeightGrams());
        existing.setStoneDetails(productDetails.getStoneDetails());
        existing.setOccasion(productDetails.getOccasion());
        existing.setSize(productDetails.getSize());
        existing.setAvailability(productDetails.isAvailability());

        JewelryItem updated = jewelryItemRepository.save(existing);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable String id) {
        if (!jewelryItemRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        jewelryItemRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
