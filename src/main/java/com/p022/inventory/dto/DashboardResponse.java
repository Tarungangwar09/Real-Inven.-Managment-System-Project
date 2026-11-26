package com.p022.inventory.dto;

import java.util.List;

/**
 * Response payload containing summary KPI metrics and recent transactions for the Dashboard API.
 */
public class DashboardResponse {

    private long totalProducts;
    private long totalWarehouses;
    private long totalInventoryQuantity;
    private long totalLowStockProducts;
    private List<StockTransactionResponse> recentTransactions;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalProducts, long totalWarehouses, long totalInventoryQuantity,
                             long totalLowStockProducts, List<StockTransactionResponse> recentTransactions) {
        this.totalProducts = totalProducts;
        this.totalWarehouses = totalWarehouses;
        this.totalInventoryQuantity = totalInventoryQuantity;
        this.totalLowStockProducts = totalLowStockProducts;
        this.recentTransactions = recentTransactions;
    }

    public long getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(long totalProducts) {
        this.totalProducts = totalProducts;
    }

    public long getTotalWarehouses() {
        return totalWarehouses;
    }

    public void setTotalWarehouses(long totalWarehouses) {
        this.totalWarehouses = totalWarehouses;
    }

    public long getTotalInventoryQuantity() {
        return totalInventoryQuantity;
    }

    public void setTotalInventoryQuantity(long totalInventoryQuantity) {
        this.totalInventoryQuantity = totalInventoryQuantity;
    }

    public long getTotalLowStockProducts() {
        return totalLowStockProducts;
    }

    public void setTotalLowStockProducts(long totalLowStockProducts) {
        this.totalLowStockProducts = totalLowStockProducts;
    }

    public List<StockTransactionResponse> getRecentTransactions() {
        return recentTransactions;
    }

    public void setRecentTransactions(List<StockTransactionResponse> recentTransactions) {
        this.recentTransactions = recentTransactions;
    }
}
