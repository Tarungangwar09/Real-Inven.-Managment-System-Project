package com.p022.inventory.entity;

/**
 * Enum defining available user roles in the application.
 * ADMIN: Full system access
 * MANAGER: Inventory management, stock operations, and reports
 * STAFF: View products/inventory and perform basic allowed operations
 */
public enum RoleName {
    ADMIN,
    MANAGER,
    STAFF
}
