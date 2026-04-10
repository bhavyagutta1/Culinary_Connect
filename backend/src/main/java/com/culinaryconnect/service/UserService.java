package com.culinaryconnect.service;
import com.culinaryconnect.dto.UserDto;
import com.culinaryconnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository userRepo;

    public UserDto getMe(String email) {
        var user = userRepo.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        return toDto(user);
    }

    public List<UserDto> getAll() {
        return userRepo.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Transactional
    public void delete(Long id) {
        userRepo.deleteById(id);
    }

    private UserDto toDto(com.culinaryconnect.entity.User u) {
        return UserDto.builder()
            .id(u.getId()).username(u.getUsername())
            .email(u.getEmail()).role(u.getRole().name())
            .bio(u.getBio()).avatarUrl(u.getAvatarUrl())
            .build();
    }
}
