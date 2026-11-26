package com.p022.inventory.service;

import com.p022.inventory.dto.WarehouseRequest;
import com.p022.inventory.dto.WarehouseResponse;

import java.util.List;

/**
 * Service interface defining business logic operations for Warehouse management.
 */
public interface WarehouseService {

    WarehouseResponse createWarehouse(WarehouseRequest request);

    List<WarehouseResponse> getAllWarehouses();

    WarehouseResponse getWarehouseById(Long id);

    WarehouseResponse getWarehouseByCode(String code);

    WarehouseResponse updateWarehouse(Long id, WarehouseRequest request);

    void deactivateWarehouse(Long id);

    void deleteWarehouse(Long id);
}
