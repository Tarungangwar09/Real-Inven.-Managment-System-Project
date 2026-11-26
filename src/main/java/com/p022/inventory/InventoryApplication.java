package com.p022.inventory;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main Entry Point for P_022 Retail Inventory Management System.
 *
 * @SpringBootApplication marks this class as a configuration class that enables:
 * 1. @EnableAutoConfiguration: Starts adding Spring beans based on classpath settings.
 * 2. @ComponentScan: Scans package com.p022.inventory for Spring components (@Controller, @Service, @Repository).
 * 3. @SpringBootConfiguration: Indicates that this class provides Spring configuration context.
 *
 * @EnableJpaAuditing enables automatic population of @CreatedDate and @LastModifiedDate fields in entities.
 */
@SpringBootApplication
@EnableJpaAuditing
public class InventoryApplication {

    public static void main(String[] args) {
        // Starts the Spring Boot container and embedded Tomcat server on port 8080
        SpringApplication.run(InventoryApplication.class, args);
    }
}
