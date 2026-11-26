package com.p022.inventory.exception;

/**
 * Custom runtime exception thrown when attempting to create a duplicate resource (e.g. existing SKU, warehouse code, username, email).
 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}
