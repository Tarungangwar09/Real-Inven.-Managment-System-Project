package com.p022.inventory.service;

import com.p022.inventory.dto.*;

import java.util.List;

/**
 * Service interface defining core business logic operations for Inventory management and Stock operations.
 */
public interface InventoryService {

    List<InventoryResponse> getAllInventory();

    List<InventoryResponse> getInventoryByWarehouse(Long warehouseId);

    List<InventoryResponse> getInventoryByProduct(Long productId);

    InventoryResponse getProductInventoryInWarehouse(Long productId, Long warehouseId);

    List<InventoryResponse> getLowStockProducts();

    InventoryResponse stockIn(StockInRequest request, String performedBy);

    InventoryResponse stockOut(StockOutRequest request, String performedBy);

    List<InventoryResponse> stockTransfer(StockTransferRequest request, String performedBy);

    List<StockTransactionResponse> getTransactionHistory(Long productId, Long warehouseId);
}
