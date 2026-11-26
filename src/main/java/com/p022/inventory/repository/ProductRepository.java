package com.p022.inventory.repository;

import com.p022.inventory.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository interface for Product entity.
 * Handles database operations for the 'products' table in MySQL.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * Finds a Product by its unique SKU (Stock Keeping Unit).
     */
    Optional<Product> findBySku(String sku);

    /**
     * Checks if a product with the given SKU already exists.
     */
    Boolean existsBySku(String sku);

    /**
     * Searches products whose names contain the given keyword (case-insensitive).
     */
    Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);

    /**
     * Filters products by Category ID.
     */
    Page<Product> findByCategoryId(Long categoryId, Pageable pageable);

    /**
     * Search products by keyword in name OR SKU (case-insensitive).
     */
    Page<Product> findByNameContainingIgnoreCaseOrSkuContainingIgnoreCase(String name, String sku, Pageable pageable);

    /**
     * Finds all active products.
     */
    List<Product> findByStatus(String status);
}
