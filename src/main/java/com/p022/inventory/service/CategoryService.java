package com.p022.inventory.service;

import com.p022.inventory.dto.CategoryRequest;
import com.p022.inventory.dto.CategoryResponse;

import java.util.List;

/**
 * Service interface defining business logic operations for Category management.
 */
public interface CategoryService {

    CategoryResponse createCategory(CategoryRequest request);

    List<CategoryResponse> getAllCategories();

    CategoryResponse getCategoryById(Long id);

    CategoryResponse updateCategory(Long id, CategoryRequest request);

    void deleteCategory(Long id);
}
