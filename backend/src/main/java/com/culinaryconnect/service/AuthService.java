package com.culinaryconnect.service;
import com.culinaryconnect.dto.*;
import com.culinaryconnect.entity.User;
import com.culinaryconnect.repository.UserRepository;
import com.culinaryconnect.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtils jwtUtils;
    private final AuthenticationManager authManager;

    public AuthResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email already registered. Please use a different email.");
        if (userRepo.existsByUsername(req.getUsername()))
            throw new RuntimeException("Username already taken. Please choose a different username.");

        var user = User.builder()
            .username(req.getUsername())
            .email(req.getEmail())
            .password(encoder.encode(req.getPassword()))
            .role(req.getRole() != null ? req.getRole() : User.Role.FOODIE)
            .totalLikes(0)
            .recipeCount(0)
            .build();
        userRepo.save(user);

        log.info("New user registered: {} ({})", user.getUsername(), user.getRole());

        String token = jwtUtils.generate(user.getEmail());
        return AuthResponse.builder()
            .token(token)
            .id(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .role(user.getRole().name())
            .message("Registration successful! Welcome to CulinaryConnect.")
            .build();
    }

    public AuthResponse login(LoginRequest req) {
        // This throws BadCredentialsException if wrong - handled by GlobalExceptionHandler
        authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));

        var user = userRepo.findByEmail(req.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("User logged in: {} ({})", user.getUsername(), user.getRole());

        String token = jwtUtils.generate(user.getEmail());
        return AuthResponse.builder()
            .token(token)
            .id(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .role(user.getRole().name())
            .avatarUrl(user.getAvatarUrl())
            .message("Login successful! Welcome back, " + user.getUsername() + ".")
            .build();
    }
}
