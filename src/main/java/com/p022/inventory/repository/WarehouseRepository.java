package com.p022.inventory.repository;

import com.p022.inventory.entity.Warehouse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository interface for Warehouse entity.
 * Handles database operations for the 'warehouses' table in MySQL.
 */
@Repository
public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {

    /**
     * Finds a Warehouse by its unique warehouse code (e.g. DEL-01, NOI-02).
     */
    Optional<Warehouse> findByCode(String code);

    /**
     * Checks if a warehouse code already exists.
     */
    Boolean existsByCode(String code);

    /**
     * Retrieves all warehouses filtered by status (e.g. ACTIVE or INACTIVE).
     */
    List<Warehouse> findByStatus(String status);
}
