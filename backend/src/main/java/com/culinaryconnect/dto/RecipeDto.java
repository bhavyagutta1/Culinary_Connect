package com.culinaryconnect.dto;
import lombok.*;
import java.time.LocalDateTime;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class RecipeDto {
    private Long   id;
    private String title;
    private String description;
    private String ingredients;
    private String steps;
    private String cuisine;
    private String difficulty;
    private Integer cookTime;
    private String imageUrl;
    private Integer likeCount;
    private LocalDateTime createdAt;
    private Long   chefId;
    private String chefName;
    private String chefAvatar;
    private Boolean isLiked;
    private Boolean isBookmarked;
}
