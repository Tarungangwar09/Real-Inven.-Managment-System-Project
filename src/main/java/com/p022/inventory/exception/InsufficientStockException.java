package com.p022.inventory.exception;

/**
 * Custom runtime exception thrown when attempting a Stock Out or Stock Transfer operation with insufficient available stock.
 */
public class InsufficientStockException extends RuntimeException {

    public InsufficientStockException(String message) {
        super(message);
    }
}
