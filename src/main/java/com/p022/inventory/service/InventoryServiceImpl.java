package com.p022.inventory.service;

import com.p022.inventory.dto.*;
import com.p022.inventory.entity.*;
import com.p022.inventory.exception.BadRequestException;
import com.p022.inventory.exception.InsufficientStockException;
import com.p022.inventory.exception.ResourceNotFoundException;
import com.p022.inventory.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Core Service implementation handling Inventory, Stock In, Stock Out, and Stock Transfer operations.
 */
@Service
public class InventoryServiceImpl implements InventoryService {

    private final InventoryRepository inventoryRepository;
    private final ProductRepository productRepository;
    private final WarehouseRepository warehouseRepository;
    private final StockTransactionRepository stockTransactionRepository;

    public InventoryServiceImpl(InventoryRepository inventoryRepository,
                                ProductRepository productRepository,
                                WarehouseRepository warehouseRepository,
                                StockTransactionRepository stockTransactionRepository) {
        this.inventoryRepository = inventoryRepository;
        this.productRepository = productRepository;
        this.warehouseRepository = warehouseRepository;
        this.stockTransactionRepository = stockTransactionRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getAllInventory() {
        return inventoryRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getInventoryByWarehouse(Long warehouseId) {
        if (!warehouseRepository.existsById(warehouseId)) {
            throw new ResourceNotFoundException("Warehouse", "id", warehouseId);
        }
        return inventoryRepository.findByWarehouseId(warehouseId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getInventoryByProduct(Long productId) {
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Product", "id", productId);
        }
        return inventoryRepository.findByProductId(productId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public InventoryResponse getProductInventoryInWarehouse(Long productId, Long warehouseId) {
        Inventory inventory = inventoryRepository.findByProductIdAndWarehouseId(productId, warehouseId)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory record not found for product id: "
                        + productId + " in warehouse id: " + warehouseId));
        return mapToResponse(inventory);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getLowStockProducts() {
        return inventoryRepository.findLowStockProducts().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public InventoryResponse stockIn(StockInRequest request, String performedBy) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId()));

        Warehouse warehouse = warehouseRepository.findById(request.getWarehouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", request.getWarehouseId()));

        Inventory inventory = inventoryRepository.findByProductIdAndWarehouseId(product.getId(), warehouse.getId())
                .orElseGet(() -> {
                    Inventory newInv = new Inventory();
                    newInv.setProduct(product);
                    newInv.setWarehouse(warehouse);
                    newInv.setQuantity(0);
                    newInv.setMinimumStockLevel(10);
                    return newInv;
                });

        int previousQuantity = inventory.getQuantity();
        int newQuantity = previousQuantity + request.getQuantity();

        inventory.setQuantity(newQuantity);
        Inventory savedInventory = inventoryRepository.save(inventory);

        // Record Transaction Audit History
        StockTransaction transaction = new StockTransaction(
                product, warehouse, TransactionType.STOCK_IN,
                request.getQuantity(), previousQuantity, newQuantity, performedBy
        );
        stockTransactionRepository.save(transaction);

        return mapToResponse(savedInventory);
    }

    @Override
    @Transactional
    public InventoryResponse stockOut(StockOutRequest request, String performedBy) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId()));

        Warehouse warehouse = warehouseRepository.findById(request.getWarehouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", request.getWarehouseId()));

        Inventory inventory = inventoryRepository.findByProductIdAndWarehouseId(product.getId(), warehouse.getId())
                .orElseThrow(() -> new InsufficientStockException("No inventory record exists for product in warehouse: " + warehouse.getName()));

        int previousQuantity = inventory.getQuantity();

        if (previousQuantity < request.getQuantity()) {
            throw new InsufficientStockException("Insufficient stock in warehouse: " + warehouse.getName()
                    + ". Available: " + previousQuantity + ", Requested: " + request.getQuantity());
        }

        int newQuantity = previousQuantity - request.getQuantity();
        inventory.setQuantity(newQuantity);
        Inventory savedInventory = inventoryRepository.save(inventory);

        // Record Transaction Audit History
        StockTransaction transaction = new StockTransaction(
                product, warehouse, TransactionType.STOCK_OUT,
                request.getQuantity(), previousQuantity, newQuantity, performedBy
        );
        stockTransactionRepository.save(transaction);

        return mapToResponse(savedInventory);
    }

    @Override
    @Transactional
    public List<InventoryResponse> stockTransfer(StockTransferRequest request, String performedBy) {
        if (request.getSourceWarehouseId().equals(request.getDestinationWarehouseId())) {
            throw new BadRequestException("Source and destination warehouses cannot be the same");
        }

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId()));

        Warehouse sourceWarehouse = warehouseRepository.findById(request.getSourceWarehouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", request.getSourceWarehouseId()));

        Warehouse destinationWarehouse = warehouseRepository.findById(request.getDestinationWarehouseId())
                .orElseThrow(() -> new ResourceNotFoundException("Warehouse", "id", request.getDestinationWarehouseId()));

        // 1. Deduct stock from Source Warehouse
        Inventory sourceInventory = inventoryRepository.findByProductIdAndWarehouseId(product.getId(), sourceWarehouse.getId())
                .orElseThrow(() -> new InsufficientStockException("No stock exists in source warehouse: " + sourceWarehouse.getName()));

        int sourcePrevQty = sourceInventory.getQuantity();
        if (sourcePrevQty < request.getQuantity()) {
            throw new InsufficientStockException("Insufficient stock in source warehouse: " + sourceWarehouse.getName()
                    + ". Available: " + sourcePrevQty + ", Requested: " + request.getQuantity());
        }

        int sourceNewQty = sourcePrevQty - request.getQuantity();
        sourceInventory.setQuantity(sourceNewQty);
        Inventory savedSourceInv = inventoryRepository.save(sourceInventory);

        // Record TRANSFER_OUT Transaction
        StockTransaction transferOutTx = new StockTransaction(
                product, sourceWarehouse, TransactionType.TRANSFER_OUT,
                request.getQuantity(), sourcePrevQty, sourceNewQty, performedBy
        );
        stockTransactionRepository.save(transferOutTx);

        // 2. Add stock to Destination Warehouse
        Inventory destInventory = inventoryRepository.findByProductIdAndWarehouseId(product.getId(), destinationWarehouse.getId())
                .orElseGet(() -> {
                    Inventory newInv = new Inventory();
                    newInv.setProduct(product);
                    newInv.setWarehouse(destinationWarehouse);
                    newInv.setQuantity(0);
                    newInv.setMinimumStockLevel(10);
                    return newInv;
                });

        int destPrevQty = destInventory.getQuantity();
        int destNewQty = destPrevQty + request.getQuantity();
        destInventory.setQuantity(destNewQty);
        Inventory savedDestInv = inventoryRepository.save(destInventory);

        // Record TRANSFER_IN Transaction
        StockTransaction transferInTx = new StockTransaction(
                product, destinationWarehouse, TransactionType.TRANSFER_IN,
                request.getQuantity(), destPrevQty, destNewQty, performedBy
        );
        stockTransactionRepository.save(transferInTx);

        List<InventoryResponse> result = new ArrayList<>();
        result.add(mapToResponse(savedSourceInv));
        result.add(mapToResponse(savedDestInv));
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<StockTransactionResponse> getTransactionHistory(Long productId, Long warehouseId) {
        List<StockTransaction> transactions;

        if (productId != null) {
            transactions = stockTransactionRepository.findByProductIdOrderByCreatedAtDesc(productId);
        } else if (warehouseId != null) {
            transactions = stockTransactionRepository.findByWarehouseIdOrderByCreatedAtDesc(warehouseId);
        } else {
            transactions = stockTransactionRepository.findAll();
        }

        return transactions.stream().map(this::mapTransactionToResponse).collect(Collectors.toList());
    }

    private InventoryResponse mapToResponse(Inventory inventory) {
        boolean isLowStock = inventory.getQuantity() <= inventory.getMinimumStockLevel();
        return new InventoryResponse(
                inventory.getId(),
                inventory.getProduct().getId(),
                inventory.getProduct().getName(),
                inventory.getProduct().getSku(),
                inventory.getWarehouse().getId(),
                inventory.getWarehouse().getName(),
                inventory.getWarehouse().getCode(),
                inventory.getQuantity(),
                inventory.getMinimumStockLevel(),
                isLowStock,
                inventory.getUpdatedAt()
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
