package com.p022.inventory.repository;

import com.p022.inventory.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository interface for Inventory entity.
 * Handles database operations for the 'inventory' table in MySQL.
 */
@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    /**
     * Finds inventory entry for a specific Product + Warehouse combination.
     */
    Optional<Inventory> findByProductIdAndWarehouseId(Long productId, Long warehouseId);

    /**
     * Retrieves all inventory items stored in a specific Warehouse.
     */
    List<Inventory> findByWarehouseId(Long warehouseId);

    /**
     * Retrieves inventory distribution across all warehouses for a specific Product.
     */
    List<Inventory> findByProductId(Long productId);

    /**
     * Finds all low-stock items where available quantity is less than or equal to minimum stock level.
     */
    @Query("SELECT i FROM Inventory i WHERE i.quantity <= i.minimumStockLevel")
    List<Inventory> findLowStockProducts();

    /**
     * Finds low-stock items for a specific warehouse.
     */
    @Query("SELECT i FROM Inventory i WHERE i.warehouse.id = :warehouseId AND i.quantity <= i.minimumStockLevel")
    List<Inventory> findLowStockProductsByWarehouse(@Param("warehouseId") Long warehouseId);

    /**
     * Calculates total aggregated inventory quantity across all warehouses.
     */
    @Query("SELECT COALESCE(SUM(i.quantity), 0) FROM Inventory i")
    Long sumTotalQuantity();

    /**
     * Counts total number of low-stock inventory records.
     */
    @Query("SELECT COUNT(i) FROM Inventory i WHERE i.quantity <= i.minimumStockLevel")
    Long countLowStockProducts();
}
