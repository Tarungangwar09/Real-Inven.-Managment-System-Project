package com.p022.inventory.service;

import com.p022.inventory.dto.ApiResponse;
import com.p022.inventory.dto.LoginRequest;
import com.p022.inventory.dto.RegisterRequest;
import com.p022.inventory.entity.Role;
import com.p022.inventory.entity.RoleName;
import com.p022.inventory.entity.User;
import com.p022.inventory.exception.DuplicateResourceException;
import com.p022.inventory.repository.RoleRepository;
import com.p022.inventory.repository.UserRepository;
import com.p022.inventory.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * JUnit 5 unit tests for AuthServiceImpl using Mockito.
 */
@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtTokenProvider tokenProvider;

    @InjectMocks
    private AuthServiceImpl authService;

    private Role managerRole;
    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;

    @BeforeEach
    void setUp() {
        managerRole = new Role(1L, RoleName.MANAGER);
        registerRequest = new RegisterRequest("tarun", "tarun@example.com", "password123", "Tarun Kumar", "MANAGER");
        loginRequest = new LoginRequest("tarun", "password123");
    }

    @Test
    @DisplayName("Should successfully register user with BCrypt password encoding")
    void register_Success() {
        when(userRepository.existsByUsername("tarun")).thenReturn(false);
        when(userRepository.existsByEmail("tarun@example.com")).thenReturn(false);
        when(roleRepository.findByName(RoleName.MANAGER)).thenReturn(Optional.of(managerRole));
        when(passwordEncoder.encode("password123")).thenReturn("$2a$10$encodedPassword");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        ApiResponse response = authService.register(registerRequest);

        assertNotNull(response);
        assertTrue(response.isSuccess());
        verify(passwordEncoder, times(1)).encode("password123");
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException when username already exists")
    void register_DuplicateUsername_ThrowsException() {
        when(userRepository.existsByUsername("tarun")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> authService.register(registerRequest));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    @DisplayName("Should login successfully and return JWT token")
    void login_Success() {
        Authentication authentication = mock(Authentication.class);
        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(authentication);
        when(tokenProvider.generateToken(authentication)).thenReturn("mocked.jwt.token");

        String token = authService.login(loginRequest);

        assertNotNull(token);
        assertEquals("mocked.jwt.token", token);
    }
}
