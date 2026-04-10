package com.culinaryconnect.config;

import com.culinaryconnect.entity.Recipe;
import com.culinaryconnect.entity.User;
import com.culinaryconnect.repository.RecipeRepository;
import com.culinaryconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepo;
    private final RecipeRepository recipeRepo;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create Admin user if not exists
        if (!userRepo.existsByEmail("admin@culinaryconnect.com")) {
            User admin = User.builder()
                .username("admin")
                .email("admin@culinaryconnect.com")
                .password(passwordEncoder.encode("admin123"))
                .role(User.Role.ADMIN)
                .bio("Platform Administrator")
                .build();
            userRepo.save(admin);
            log.info("✅ Admin user created: admin@culinaryconnect.com / admin123");
        }

        // Create Chef user if not exists
        if (!userRepo.existsByEmail("mario@culinaryconnect.com")) {
            User chef = User.builder()
                .username("chef_mario")
                .email("mario@culinaryconnect.com")
                .password(passwordEncoder.encode("chef123"))
                .role(User.Role.CHEF)
                .bio("Passionate Italian chef with 10+ years experience")
                .recipeCount(0)
                .totalLikes(0)
                .build();
            userRepo.save(chef);
            log.info("✅ Chef user created: mario@culinaryconnect.com / chef123");

            // Create a sample recipe for this chef
            if (recipeRepo.findByChefIdOrderByCreatedAtDesc(chef.getId()).isEmpty()) {
                Recipe recipe = Recipe.builder()
                    .title("Classic Spaghetti Carbonara")
                    .description("A creamy Italian pasta dish made with eggs, cheese, pancetta and black pepper. " +
                                 "Quick, delicious and authentic Roman cuisine.")
                    .ingredients("400g spaghetti\n200g pancetta or bacon\n4 large eggs\n" +
                                 "100g Pecorino Romano cheese\n50g Parmesan\n" +
                                 "Freshly ground black pepper\nSalt for pasta water")
                    .steps("Bring a large pot of salted water to boil and cook spaghetti until al dente.\n" +
                           "While pasta cooks, fry pancetta in a large skillet until crispy.\n" +
                           "In a bowl, whisk together eggs and grated cheese until combined.\n" +
                           "Reserve 1 cup of pasta cooking water before draining.\n" +
                           "Remove skillet from heat completely to avoid scrambling eggs.\n" +
                           "Add drained pasta to pancetta, toss to combine.\n" +
                           "Pour egg mixture over pasta, tossing quickly.\n" +
                           "Add pasta water splash by splash to reach creamy consistency.\n" +
                           "Season generously with black pepper and serve immediately.")
                    .cuisine("Italian")
                    .difficulty(Recipe.Difficulty.MEDIUM)
                    .cookTime(25)
                    .imageUrl("https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop")
                    .chef(chef)
                    .build();
                recipeRepo.save(recipe);
                chef.setRecipeCount(1);
                userRepo.save(chef);
                log.info("✅ Sample recipe created: Classic Spaghetti Carbonara");
            }
        }

        // Create Foodie user if not exists
        if (!userRepo.existsByEmail("foodie@culinaryconnect.com")) {
            User foodie = User.builder()
                .username("foodie_user")
                .email("foodie@culinaryconnect.com")
                .password(passwordEncoder.encode("foodie123"))
                .role(User.Role.FOODIE)
                .bio("Food lover exploring cuisines from around the world!")
                .build();
            userRepo.save(foodie);
            log.info("✅ Foodie user created: foodie@culinaryconnect.com / foodie123");
        }

        log.info("🍳 CulinaryConnect data initialization complete!");
        log.info("📋 Login credentials:");
        log.info("   Admin  → admin@culinaryconnect.com  / admin123");
        log.info("   Chef   → mario@culinaryconnect.com  / chef123");
        log.info("   Foodie → foodie@culinaryconnect.com / foodie123");
    }
}
