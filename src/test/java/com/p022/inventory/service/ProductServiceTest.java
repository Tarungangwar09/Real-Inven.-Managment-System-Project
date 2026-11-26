package com.p022.inventory.service;

import com.p022.inventory.dto.ProductRequest;
import com.p022.inventory.dto.ProductResponse;
import com.p022.inventory.entity.Category;
import com.p022.inventory.entity.Product;
import com.p022.inventory.exception.DuplicateResourceException;
import com.p022.inventory.exception.ResourceNotFoundException;
import com.p022.inventory.repository.CategoryRepository;
import com.p022.inventory.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * JUnit 5 unit tests for ProductServiceImpl using Mockito.
 */
@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private ProductServiceImpl productService;

    private Category testCategory;
    private Product testProduct;
    private ProductRequest productRequest;

    @BeforeEach
    void setUp() {
        testCategory = new Category("Electronics", "Electronic Devices");
        testCategory.setId(1L);

        testProduct = new Product("Laptop", "LAP-001", "High performance laptop", new BigDecimal("75000.00"), testCategory, "ACTIVE");
        testProduct.setId(10L);

        productRequest = new ProductRequest("Laptop", "LAP-001", "High performance laptop", new BigDecimal("75000.00"), 1L, "ACTIVE");
    }

    @Test
    @DisplayName("Should successfully create a product when SKU is unique")
    void createProduct_Success() {
        when(productRepository.existsBySku("LAP-001")).thenReturn(false);
        when(categoryRepository.findById(1L)).thenReturn(Optional.of(testCategory));
        when(productRepository.save(any(Product.class))).thenReturn(testProduct);

        ProductResponse response = productService.createProduct(productRequest);

        assertNotNull(response);
        assertEquals("Laptop", response.getName());
        assertEquals("LAP-001", response.getSku());
        assertEquals("Electronics", response.getCategoryName());
        verify(productRepository, times(1)).save(any(Product.class));
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException when creating a product with existing SKU")
    void createProduct_DuplicateSku_ThrowsException() {
        when(productRepository.existsBySku("LAP-001")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> productService.createProduct(productRequest));
        verify(productRepository, never()).save(any(Product.class));
    }

    @Test
    @DisplayName("Should find product by ID successfully")
    void getProductById_Success() {
        when(productRepository.findById(10L)).thenReturn(Optional.of(testProduct));

        ProductResponse response = productService.getProductById(10L);

        assertNotNull(response);
        assertEquals(10L, response.getId());
        assertEquals("Laptop", response.getName());
    }

    @Test
    @DisplayName("Should throw ResourceNotFoundException when product ID is invalid")
    void getProductById_NotFound_ThrowsException() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> productService.getProductById(99L));
    }
}
