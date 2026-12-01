package com.kyalo.universitytimetabling.config;

import com.kyalo.universitytimetabling.domain.Role;
import com.kyalo.universitytimetabling.domain.User;
import com.kyalo.universitytimetabling.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            userRepository.save(User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build());

            userRepository.save(User.builder()
                    .username("instructor")
                    .password(passwordEncoder.encode("instructor123"))
                    .role(Role.INSTRUCTOR)
                    .build());

            userRepository.save(User.builder()
                    .username("student")
                    .password(passwordEncoder.encode("student123"))
                    .role(Role.STUDENT)
                    .build());
        }
    }
}
