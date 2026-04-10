package com.culinaryconnect.dto;
import lombok.*;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class AuthResponse {
    private String token;
    private Long   id;
    private String username;
    private String email;
    private String role;
    private String avatarUrl;
    private String message;
}
