package com.culinaryconnect.controller;
import com.culinaryconnect.dto.*;
import com.culinaryconnect.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final RecipeService recipeService;

    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAll());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<ApiResponse> deleteUser(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.ok(ApiResponse.builder().success(true).message("User deleted").build());
    }

    @DeleteMapping("/recipes/{id}")
    public ResponseEntity<ApiResponse> deleteRecipe(@PathVariable Long id, Authentication auth) {
        recipeService.delete(id, auth.getName());
        return ResponseEntity.ok(ApiResponse.builder().success(true).message("Recipe deleted").build());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String,Object>> getStats() {
        var users = userService.getAll();
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalUsers", users.size());
        stats.put("chefs", users.stream().filter(u -> "CHEF".equals(u.getRole())).count());
        stats.put("foodies", users.stream().filter(u -> "FOODIE".equals(u.getRole())).count());
        stats.put("admins", users.stream().filter(u -> "ADMIN".equals(u.getRole())).count());
        return ResponseEntity.ok(stats);
    }
}
