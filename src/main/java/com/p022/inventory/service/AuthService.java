package com.p022.inventory.service;

import com.p022.inventory.dto.ApiResponse;
import com.p022.inventory.dto.LoginRequest;
import com.p022.inventory.dto.RegisterRequest;

/**
 * Service interface defining business logic operations for User Registration and Authentication.
 */
public interface AuthService {

    ApiResponse register(RegisterRequest request);

    String login(LoginRequest request);
}
