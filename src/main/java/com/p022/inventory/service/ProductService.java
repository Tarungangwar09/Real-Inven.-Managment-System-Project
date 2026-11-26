package com.p022.inventory.service;

import com.p022.inventory.dto.ProductRequest;
import com.p022.inventory.dto.ProductResponse;
import org.springframework.data.domain.Page;

/**
 * Service interface defining business logic operations for Product management.
 */
public interface ProductService {

    ProductResponse createProduct(ProductRequest request);

    Page<ProductResponse> getAllProducts(int page, int size, String sortBy, String sortDir);

    ProductResponse getProductById(Long id);

    ProductResponse getProductBySku(String sku);

    ProductResponse updateProduct(Long id, ProductRequest request);

    void deleteProduct(Long id);

    Page<ProductResponse> searchProducts(String keyword, int page, int size);

    Page<ProductResponse> getProductsByCategory(Long categoryId, int page, int size);
}
