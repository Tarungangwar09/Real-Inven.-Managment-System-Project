package com.p022.inventory.repository;

import com.p022.inventory.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA Repository interface for User entity.
 * Handles database operations for the 'users' table in MySQL.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Finds a User by username. Used during login authentication.
     */
    Optional<User> findByUsername(String username);

    /**
     * Finds a User by email address.
     */
    Optional<User> findByEmail(String email);

    /**
     * Checks if a user already exists with the given username (registration validation).
     */
    Boolean existsByUsername(String username);

    /**
     * Checks if a user already exists with the given email address.
     */
    Boolean existsByEmail(String email);
}
