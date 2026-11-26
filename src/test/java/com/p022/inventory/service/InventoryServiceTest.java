package com.p022.inventory.service;

import com.p022.inventory.dto.*;
import com.p022.inventory.entity.*;
import com.p022.inventory.exception.BadRequestException;
import com.p022.inventory.exception.InsufficientStockException;
import com.p022.inventory.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * JUnit 5 unit tests for InventoryServiceImpl using Mockito.
 * Tests Stock In, Stock Out, Insufficient Stock exceptions, and multi-warehouse Stock Transfer logic.
 */
@ExtendWith(MockitoExtension.class)
class InventoryServiceTest {

    @Mock
    private InventoryRepository inventoryRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private WarehouseRepository warehouseRepository;

    @Mock
    private StockTransactionRepository stockTransactionRepository;

    @InjectMocks
    private InventoryServiceImpl inventoryService;

    private Product laptop;
    private Warehouse delhiWarehouse;
    private Warehouse noidaWarehouse;
    private Inventory delhiInventory;
    private Inventory noidaInventory;

    @BeforeEach
    void setUp() {
        Category electronics = new Category("Electronics", "Tech products");
        electronics.setId(1L);

        laptop = new Product("Laptop", "LAP-001", "Gaming Laptop", new BigDecimal("80000.00"), electronics, "ACTIVE");
        laptop.setId(10L);

        delhiWarehouse = new Warehouse("Delhi Warehouse", "DEL-01", "Connaught Place", "Delhi", "Delhi", "Amit", "ACTIVE");
        delhiWarehouse.setId(100L);

        noidaWarehouse = new Warehouse("Noida Warehouse", "NOI-02", "Sector 62", "Noida", "UP", "Rohan", "ACTIVE");
        noidaWarehouse.setId(200L);

        delhiInventory = new Inventory(laptop, delhiWarehouse, 100, 10);
        delhiInventory.setId(1000L);

        noidaInventory = new Inventory(laptop, noidaWarehouse, 50, 10);
        noidaInventory.setId(2000L);
    }

    @Test
    @DisplayName("Stock In should increment existing inventory quantity and log transaction")
    void stockIn_Success() {
        StockInRequest request = new StockInRequest(10L, 100L, 50);

        when(productRepository.findById(10L)).thenReturn(Optional.of(laptop));
        when(warehouseRepository.findById(100L)).thenReturn(Optional.of(delhiWarehouse));
        when(inventoryRepository.findByProductIdAndWarehouseId(10L, 100L)).thenReturn(Optional.of(delhiInventory));
        when(inventoryRepository.save(any(Inventory.class))).thenAnswer(invocation -> invocation.getArgument(0));

        InventoryResponse response = inventoryService.stockIn(request, "admin");

        assertNotNull(response);
        assertEquals(150, response.getQuantity()); // 100 + 50 = 150
        verify(stockTransactionRepository, times(1)).save(any(StockTransaction.class));
    }

    @Test
    @DisplayName("Stock Out should decrement inventory quantity when sufficient stock is available")
    void stockOut_Success() {
        StockOutRequest request = new StockOutRequest(10L, 100L, 20);

        when(productRepository.findById(10L)).thenReturn(Optional.of(laptop));
        when(warehouseRepository.findById(100L)).thenReturn(Optional.of(delhiWarehouse));
        when(inventoryRepository.findByProductIdAndWarehouseId(10L, 100L)).thenReturn(Optional.of(delhiInventory));
        when(inventoryRepository.save(any(Inventory.class))).thenAnswer(invocation -> invocation.getArgument(0));

        InventoryResponse response = inventoryService.stockOut(request, "admin");

        assertNotNull(response);
        assertEquals(80, response.getQuantity()); // 100 - 20 = 80
        verify(stockTransactionRepository, times(1)).save(any(StockTransaction.class));
    }

    @Test
    @DisplayName("Stock Out should throw InsufficientStockException when requested quantity exceeds available stock")
    void stockOut_InsufficientStock_ThrowsException() {
        StockOutRequest request = new StockOutRequest(10L, 100L, 500); // 500 requested, only 100 available

        when(productRepository.findById(10L)).thenReturn(Optional.of(laptop));
        when(warehouseRepository.findById(100L)).thenReturn(Optional.of(delhiWarehouse));
        when(inventoryRepository.findByProductIdAndWarehouseId(10L, 100L)).thenReturn(Optional.of(delhiInventory));

        assertThrows(InsufficientStockException.class, () -> inventoryService.stockOut(request, "admin"));
        verify(inventoryRepository, never()).save(any(Inventory.class));
    }

    @Test
    @DisplayName("Stock Transfer should atomically deduct from Delhi and add to Noida warehouse")
    void stockTransfer_Success() {
        StockTransferRequest request = new StockTransferRequest(10L, 100L, 200L, 20); // Transfer 20 from Delhi to Noida

        when(productRepository.findById(10L)).thenReturn(Optional.of(laptop));
        when(warehouseRepository.findById(100L)).thenReturn(Optional.of(delhiWarehouse));
        when(warehouseRepository.findById(200L)).thenReturn(Optional.of(noidaWarehouse));

        when(inventoryRepository.findByProductIdAndWarehouseId(10L, 100L)).thenReturn(Optional.of(delhiInventory));
        when(inventoryRepository.findByProductIdAndWarehouseId(10L, 200L)).thenReturn(Optional.of(noidaInventory));
        when(inventoryRepository.save(any(Inventory.class))).thenAnswer(invocation -> invocation.getArgument(0));

        List<InventoryResponse> result = inventoryService.stockTransfer(request, "admin");

        assertNotNull(result);
        assertEquals(2, result.size());

        // Delhi (Source) = 100 - 20 = 80
        assertEquals(80, result.get(0).getQuantity());
        assertEquals("Delhi Warehouse", result.get(0).getWarehouseName());

        // Noida (Destination) = 50 + 20 = 70
        assertEquals(70, result.get(1).getQuantity());
        assertEquals("Noida Warehouse", result.get(1).getWarehouseName());

        // Verified 2 Stock Transactions created (TRANSFER_OUT & TRANSFER_IN)
        verify(stockTransactionRepository, times(2)).save(any(StockTransaction.class));
    }

    @Test
    @DisplayName("Stock Transfer should throw BadRequestException if source and destination warehouses are identical")
    void stockTransfer_SameWarehouse_ThrowsException() {
        StockTransferRequest request = new StockTransferRequest(10L, 100L, 100L, 20); // Same warehouse ID

        assertThrows(BadRequestException.class, () -> inventoryService.stockTransfer(request, "admin"));
        verify(stockTransactionRepository, never()).save(any(StockTransaction.class));
    }
}
