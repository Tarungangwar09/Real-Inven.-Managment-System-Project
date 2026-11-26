package com.p022.inventory.repository;

import com.p022.inventory.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA Repository interface for Category entity.
 * Handles database operations for the 'categories' table in MySQL.
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /**
     * Finds a Category by its unique name.
     */
    Optional<Category> findByName(String name);

    /**
     * Checks if a category with the given name already exists.
     */
    Boolean existsByName(String name);
}
