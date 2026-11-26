package com.p022.inventory.repository;

import com.p022.inventory.entity.Role;
import com.p022.inventory.entity.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA Repository interface for Role entity.
 * Provides database CRUD operations for the 'roles' table in MySQL.
 */
@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {

    /**
     * Finds a Role by its RoleName enum value (e.g. ADMIN, MANAGER, STAFF).
     *
     * @param name RoleName enum
     * @return Optional containing the Role if found
     */
    Optional<Role> findByName(RoleName name);
}
