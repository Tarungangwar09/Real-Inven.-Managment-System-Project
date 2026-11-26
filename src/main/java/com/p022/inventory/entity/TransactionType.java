package com.p022.inventory.entity;

/**
 * Enum defining stock transaction types.
 * STOCK_IN: Receiving stock into a warehouse
 * STOCK_OUT: Removing stock from a warehouse
 * TRANSFER_IN: Receiving stock transferred from another warehouse
 * TRANSFER_OUT: Sending stock transferred to another warehouse
 */
public enum TransactionType {
    STOCK_IN,
    STOCK_OUT,
    TRANSFER_IN,
    TRANSFER_OUT
}
