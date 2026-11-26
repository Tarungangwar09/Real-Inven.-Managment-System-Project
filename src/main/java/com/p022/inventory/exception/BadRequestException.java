package com.p022.inventory.exception;

/**
 * Custom runtime exception thrown for invalid input requests or illegal business rule operations.
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
