package com.culinaryconnect.dto;
import jakarta.validation.constraints.*;
import lombok.*;

@Getter @Setter
public class RecipeRequest {
    @NotBlank private String title;
    private String description;
    @NotBlank private String ingredients;
    @NotBlank private String steps;
    private String cuisine;
    private String difficulty;
    private Integer cookTime;
    private String imageUrl;
}
