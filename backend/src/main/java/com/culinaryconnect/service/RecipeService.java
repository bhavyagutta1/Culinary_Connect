package com.culinaryconnect.service;
import com.culinaryconnect.dto.*;
import com.culinaryconnect.entity.*;
import com.culinaryconnect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class RecipeService {

    private final RecipeRepository recipeRepo;
    private final UserRepository userRepo;
    private final LikeRepository likeRepo;
    private final BookmarkRepository bookmarkRepo;

    public RecipeDto create(RecipeRequest req, String email) {
        var chef = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if (chef.getRole() == User.Role.FOODIE)
            throw new RuntimeException("Only Chefs can create recipes");

        Recipe.Difficulty diff = Recipe.Difficulty.EASY;
        if (req.getDifficulty() != null) {
            try { diff = Recipe.Difficulty.valueOf(req.getDifficulty().toUpperCase()); }
            catch (Exception ignored) {}
        }

        var recipe = Recipe.builder()
            .title(req.getTitle())
            .description(req.getDescription())
            .ingredients(req.getIngredients())
            .steps(req.getSteps())
            .cuisine(req.getCuisine())
            .difficulty(diff)
            .cookTime(req.getCookTime())
            .imageUrl(req.getImageUrl())
            .chef(chef)
            .build();

        var saved = recipeRepo.save(recipe);
        chef.setRecipeCount(chef.getRecipeCount() + 1);
        userRepo.save(chef);
        return toDto(saved, null);
    }

    @Transactional(readOnly = true)
    public List<RecipeDto> getAll(String email) {
        return recipeRepo.findAllByOrderByCreatedAtDesc()
            .stream().map(r -> toDto(r, email)).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public RecipeDto getById(Long id, String email) {
        var r = recipeRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Recipe not found"));
        return toDto(r, email);
    }

    @Transactional(readOnly = true)
    public List<RecipeDto> getByChef(Long chefId, String email) {
        return recipeRepo.findByChefIdOrderByCreatedAtDesc(chefId)
            .stream().map(r -> toDto(r, email)).collect(Collectors.toList());
    }

    public RecipeDto update(Long id, RecipeRequest req, String email) {
        var recipe = recipeRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Recipe not found"));
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if (!recipe.getChef().getId().equals(user.getId()) && user.getRole() != User.Role.ADMIN)
            throw new RuntimeException("Unauthorized");

        if (req.getTitle() != null)       recipe.setTitle(req.getTitle());
        if (req.getDescription() != null)  recipe.setDescription(req.getDescription());
        if (req.getIngredients() != null)  recipe.setIngredients(req.getIngredients());
        if (req.getSteps() != null)        recipe.setSteps(req.getSteps());
        if (req.getCuisine() != null)      recipe.setCuisine(req.getCuisine());
        if (req.getCookTime() != null)     recipe.setCookTime(req.getCookTime());
        if (req.getImageUrl() != null)     recipe.setImageUrl(req.getImageUrl());
        if (req.getDifficulty() != null) {
            try { recipe.setDifficulty(Recipe.Difficulty.valueOf(req.getDifficulty().toUpperCase())); }
            catch (Exception ignored) {}
        }
        return toDto(recipeRepo.save(recipe), email);
    }

    public void delete(Long id, String email) {
        var recipe = recipeRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Recipe not found"));
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

        if (!recipe.getChef().getId().equals(user.getId()) && user.getRole() != User.Role.ADMIN)
            throw new RuntimeException("Unauthorized");

        recipeRepo.delete(recipe);
    }

    public ApiResponse toggleLike(Long recipeId, String email) {
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        var recipe = recipeRepo.findById(recipeId)
            .orElseThrow(() -> new RuntimeException("Recipe not found"));

        var existing = likeRepo.findByUserIdAndRecipeId(user.getId(), recipeId);
        if (existing.isPresent()) {
            likeRepo.delete(existing.get());
            recipe.setLikeCount(Math.max(0, recipe.getLikeCount() - 1));
            recipe.getChef().setTotalLikes(Math.max(0, recipe.getChef().getTotalLikes() - 1));
            recipeRepo.save(recipe);
            userRepo.save(recipe.getChef());
            return ApiResponse.builder().success(true).message("Unliked").build();
        } else {
            likeRepo.save(Like.builder().userId(user.getId()).recipeId(recipeId).build());
            recipe.setLikeCount(recipe.getLikeCount() + 1);
            recipe.getChef().setTotalLikes(recipe.getChef().getTotalLikes() + 1);
            recipeRepo.save(recipe);
            userRepo.save(recipe.getChef());
            return ApiResponse.builder().success(true).message("Liked").build();
        }
    }

    public ApiResponse toggleBookmark(Long recipeId, String email) {
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        recipeRepo.findById(recipeId)
            .orElseThrow(() -> new RuntimeException("Recipe not found"));

        var existing = bookmarkRepo.findByUserIdAndRecipeId(user.getId(), recipeId);
        if (existing.isPresent()) {
            bookmarkRepo.delete(existing.get());
            return ApiResponse.builder().success(true).message("Bookmark removed").build();
        } else {
            bookmarkRepo.save(Bookmark.builder().userId(user.getId()).recipeId(recipeId).build());
            return ApiResponse.builder().success(true).message("Bookmarked").build();
        }
    }

    @Transactional(readOnly = true)
    public List<RecipeDto> getBookmarks(String email) {
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return bookmarkRepo.findByUserId(user.getId()).stream()
            .map(b -> recipeRepo.findById(b.getRecipeId()).map(r -> toDto(r, email)).orElse(null))
            .filter(r -> r != null)
            .collect(Collectors.toList());
    }

    private RecipeDto toDto(Recipe r, String currentEmail) {
        boolean liked = false;
        boolean bookmarked = false;
        if (currentEmail != null) {
            var user = userRepo.findByEmail(currentEmail).orElse(null);
            if (user != null) {
                liked = likeRepo.existsByUserIdAndRecipeId(user.getId(), r.getId());
                bookmarked = bookmarkRepo.existsByUserIdAndRecipeId(user.getId(), r.getId());
            }
        }
        return RecipeDto.builder()
            .id(r.getId())
            .title(r.getTitle())
            .description(r.getDescription())
            .ingredients(r.getIngredients())
            .steps(r.getSteps())
            .cuisine(r.getCuisine())
            .difficulty(r.getDifficulty() != null ? r.getDifficulty().name() : null)
            .cookTime(r.getCookTime())
            .imageUrl(r.getImageUrl())
            .likeCount(r.getLikeCount())
            .createdAt(r.getCreatedAt())
            .chefId(r.getChef().getId())
            .chefName(r.getChef().getUsername())
            .chefAvatar(r.getChef().getAvatarUrl())
            .isLiked(liked)
            .isBookmarked(bookmarked)
            .build();
    }

    private ApiResponse apiResponse(boolean success, String msg) {
        return ApiResponse.builder().success(success).message(msg).build();
    }
}
