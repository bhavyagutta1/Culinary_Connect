package com.culinaryconnect.service;
import com.culinaryconnect.dto.LeaderboardDto;
import com.culinaryconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LeaderboardService {

    private final UserRepository userRepo;

    public List<LeaderboardDto> getLeaderboard() {
        return userRepo.findAll().stream()
            .filter(u -> u.getRole() == com.culinaryconnect.entity.User.Role.CHEF
                      || u.getRole() == com.culinaryconnect.entity.User.Role.ADMIN)
            .sorted((a, b) -> {
                int likeDiff = b.getTotalLikes() - a.getTotalLikes();
                return likeDiff != 0 ? likeDiff : b.getRecipeCount() - a.getRecipeCount();
            })
            .map(u -> LeaderboardDto.builder()
                .id(u.getId())
                .username(u.getUsername())
                .totalLikes(u.getTotalLikes())
                .recipeCount(u.getRecipeCount())
                .build())
            .collect(Collectors.toList());
    }
}
