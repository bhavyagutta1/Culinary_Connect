package com.culinaryconnect.repository;
import com.culinaryconnect.entity.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, Long> {
    List<Recipe> findByChefIdOrderByCreatedAtDesc(Long chefId);
    List<Recipe> findAllByOrderByCreatedAtDesc();
}
