package com.p022.inventory.security;

import com.p022.inventory.entity.Category;
import com.p022.inventory.entity.Role;
import com.p022.inventory.entity.RoleName;
import com.p022.inventory.entity.User;
import com.p022.inventory.repository.CategoryRepository;
import com.p022.inventory.repository.RoleRepository;
import com.p022.inventory.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * CommandLineRunner component that automatically seeds default roles, default categories,
 * and a default Admin user into MySQL upon application startup.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(RoleRepository roleRepository,
                           UserRepository userRepository,
                           CategoryRepository categoryRepository,
                           PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // 1. Seed default Roles if missing
        Role adminRole = roleRepository.findByName(RoleName.ADMIN)
                .orElseGet(() -> roleRepository.save(new Role(RoleName.ADMIN)));

        roleRepository.findByName(RoleName.MANAGER)
                .orElseGet(() -> roleRepository.save(new Role(RoleName.MANAGER)));

        roleRepository.findByName(RoleName.STAFF)
                .orElseGet(() -> roleRepository.save(new Role(RoleName.STAFF)));

        // 2. Seed default Admin user if missing
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@inventory.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFullName("System Administrator");
            admin.setRole(adminRole);
            admin.setStatus("ACTIVE");
            userRepository.save(admin);
        }

        // 3. Seed default Categories if missing
        if (categoryRepository.count() == 0) {
            categoryRepository.save(new Category("Electronics", "Electronic gadgets, laptops, smartphones, and accessories"));
            categoryRepository.save(new Category("Furniture", "Office desks, chairs, tables, and storage furniture"));
            categoryRepository.save(new Category("Clothing", "Retail apparel, shirts, jackets, and garments"));
            categoryRepository.save(new Category("General", "General retail inventory items"));
        }
    }
}
