package com.p022.inventory.repository;

import com.p022.inventory.entity.StockTransaction;
import com.p022.inventory.entity.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA Repository interface for StockTransaction entity.
 * Handles historical stock movement records in the 'stock_transactions' table in MySQL.
 */
@Repository
public interface StockTransactionRepository extends JpaRepository<StockTransaction, Long> {

    /**
     * Retrieves stock transactions for a specific Product.
     */
    List<StockTransaction> findByProductIdOrderByCreatedAtDesc(Long productId);

    /**
     * Retrieves stock transactions for a specific Warehouse.
     */
    List<StockTransaction> findByWarehouseIdOrderByCreatedAtDesc(Long warehouseId);

    /**
     * Filters stock transactions by transaction type (STOCK_IN, STOCK_OUT, TRANSFER_IN, TRANSFER_OUT).
     */
    List<StockTransaction> findByTransactionTypeOrderByCreatedAtDesc(TransactionType transactionType);

    /**
     * Retrieves recent transactions ordered by newest first (used for Dashboard summary).
     */
    List<StockTransaction> findTop10ByOrderByCreatedAtDesc();
}
