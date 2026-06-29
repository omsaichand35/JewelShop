package com.maisonluxe.backend.repository;

import com.maisonluxe.backend.model.JewelryItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface JewelryItemRepository extends JpaRepository<JewelryItem, String> {
    List<JewelryItem> findByCategory(String category);
    List<JewelryItem> findByAvailabilityTrue();
}
