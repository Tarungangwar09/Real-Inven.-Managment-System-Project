package com.p022.inventory.service;

import com.p022.inventory.dto.DashboardResponse;
import com.p022.inventory.dto.StockTransactionResponse;
import com.p022.inventory.entity.StockTransaction;
import com.p022.inventory.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service implementation for Dashboard KPI aggregation and metrics.
 */
@Service
public class DashboardServiceImpl implements DashboardService {

    private final ProductRepository productRepository;
    private final WarehouseRepository warehouseRepository;
    private final InventoryRepository inventoryRepository;
    private final StockTransactionRepository stockTransactionRepository;

    public DashboardServiceImpl(ProductRepository productRepository,
                                 WarehouseRepository warehouseRepository,
                                 InventoryRepository inventoryRepository,
                                 StockTransactionRepository stockTransactionRepository) {
        this.productRepository = productRepository;
        this.warehouseRepository = warehouseRepository;
        this.inventoryRepository = inventoryRepository;
        this.stockTransactionRepository = stockTransactionRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardResponse getDashboardSummary() {
        long totalProducts = productRepository.count();
        long totalWarehouses = warehouseRepository.count();
        long totalInventoryQuantity = inventoryRepository.sumTotalQuantity();
        long totalLowStockProducts = inventoryRepository.countLowStockProducts();

        List<StockTransactionResponse> recentTransactions = stockTransactionRepository
                .findTop10ByOrderByCreatedAtDesc().stream()
                .map(this::mapTransactionToResponse)
                .collect(Collectors.toList());

        return new DashboardResponse(
                totalProducts,
                totalWarehouses,
                totalInventoryQuantity,
                totalLowStockProducts,
                recentTransactions
        );
    }

    private StockTransactionResponse mapTransactionToResponse(StockTransaction tx) {
        return new StockTransactionResponse(
                tx.getId(),
                tx.getProduct().getId(),
                tx.getProduct().getName(),
                tx.getProduct().getSku(),
                tx.getWarehouse().getId(),
                tx.getWarehouse().getName(),
                tx.getTransactionType(),
                tx.getQuantity(),
                tx.getPreviousQuantity(),
                tx.getNewQuantity(),
                tx.getPerformedBy(),
                tx.getCreatedAt()
        );
    }
}
