package com.culinaryconnect.dto;
import lombok.*;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class LeaderboardDto {
    private Long   id;
    private String username;
    private Integer totalLikes;
    private Integer recipeCount;
}
