package com.culinaryconnect.controller;
import com.culinaryconnect.dto.*;
import com.culinaryconnect.service.RecipeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@RequiredArgsConstructor
public class RecipeController {

    private final RecipeService recipeService;

    @GetMapping
    public ResponseEntity<List<RecipeDto>> getAll(Authentication auth) {
        String email = auth != null ? auth.getName() : null;
        return ResponseEntity.ok(recipeService.getAll(email));
    }

    @GetMapping("/{id}")
    public ResponseEntity<RecipeDto> getById(@PathVariable Long id, Authentication auth) {
        String email = auth != null ? auth.getName() : null;
        return ResponseEntity.ok(recipeService.getById(id, email));
    }

    @PostMapping
    public ResponseEntity<RecipeDto> create(@Valid @RequestBody RecipeRequest req, Authentication auth) {
        return ResponseEntity.ok(recipeService.create(req, auth.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RecipeDto> update(@PathVariable Long id,
                                             @RequestBody RecipeRequest req,
                                             Authentication auth) {
        return ResponseEntity.ok(recipeService.update(id, req, auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id, Authentication auth) {
        recipeService.delete(id, auth.getName());
        return ResponseEntity.ok(ApiResponse.builder().success(true).message("Recipe deleted").build());
    }

    @PostMapping("/{id}/like")
    public ResponseEntity<ApiResponse> like(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(recipeService.toggleLike(id, auth.getName()));
    }

    @PostMapping("/{id}/bookmark")
    public ResponseEntity<ApiResponse> bookmark(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(recipeService.toggleBookmark(id, auth.getName()));
    }

    @GetMapping("/bookmarks")
    public ResponseEntity<List<RecipeDto>> getBookmarks(Authentication auth) {
        return ResponseEntity.ok(recipeService.getBookmarks(auth.getName()));
    }

    @GetMapping("/chef/{chefId}")
    public ResponseEntity<List<RecipeDto>> getByChef(@PathVariable Long chefId, Authentication auth) {
        String email = auth != null ? auth.getName() : null;
        return ResponseEntity.ok(recipeService.getByChef(chefId, email));
    }
}
