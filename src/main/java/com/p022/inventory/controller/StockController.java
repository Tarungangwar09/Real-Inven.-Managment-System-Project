package com.p022.inventory.controller;

import com.p022.inventory.dto.*;
import com.p022.inventory.service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Stock Operations (Stock In, Stock Out, Stock Transfer) and Transaction Audit history.
 */
@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final InventoryService inventoryService;

    public StockController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping("/in")
    public ResponseEntity<InventoryResponse> stockIn(@Valid @RequestBody StockInRequest request, Authentication authentication) {
        String performedBy = (authentication != null && authentication.getName() != null) ? authentication.getName() : "SYSTEM";
        return ResponseEntity.ok(inventoryService.stockIn(request, performedBy));
    }

    @PostMapping("/out")
    public ResponseEntity<InventoryResponse> stockOut(@Valid @RequestBody StockOutRequest request, Authentication authentication) {
        String performedBy = (authentication != null && authentication.getName() != null) ? authentication.getName() : "SYSTEM";
        return ResponseEntity.ok(inventoryService.stockOut(request, performedBy));
    }

    @PostMapping("/transfer")
    public ResponseEntity<List<InventoryResponse>> stockTransfer(@Valid @RequestBody StockTransferRequest request, Authentication authentication) {
        String performedBy = (authentication != null && authentication.getName() != null) ? authentication.getName() : "SYSTEM";
        return ResponseEntity.ok(inventoryService.stockTransfer(request, performedBy));
    }

    @GetMapping("/transactions")
    public ResponseEntity<List<StockTransactionResponse>> getTransactionHistory(
            @RequestParam(required = false) Long productId,
            @RequestParam(required = false) Long warehouseId) {
        return ResponseEntity.ok(inventoryService.getTransactionHistory(productId, warehouseId));
    }
}
