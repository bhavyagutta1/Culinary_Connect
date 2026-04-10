package com.culinaryconnect.dto;
import lombok.*;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class UserDto {
    private Long   id;
    private String username;
    private String email;
    private String role;
    private String bio;
    private String avatarUrl;
}
