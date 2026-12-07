package com.example.api_server.controller;

import com.example.api_server.JwtUtil;
import com.example.api_server.dto.SignupRequest;
import com.example.api_server.entity.Post;
import com.example.api_server.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final JdbcUserDetailsManager userDetailsManager;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final PostService postService;

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest req) {
        if (req.username() == null || req.username().isBlank() || req.password() == null || req.password().isBlank()) {
            return "아이디와 비밀번호를 모두 입력하세요.";
        }
        if (userDetailsManager.userExists(req.username())) {
            return "이미 존재하는 아이디입니다.";
        }

        UserDetails user = User.builder()
                .username(req.username())
                .password(passwordEncoder.encode(req.password()))
                .roles("USER")
                .build();

        userDetailsManager.createUser(user);
        return "회원가입 완료: " + req.username();
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody SignupRequest req) {
        if (req.username() == null || !userDetailsManager.userExists(req.username())) {
            return ResponseEntity.status(401).body("아이디가 존재하지 않습니다.");
        }

        UserDetails user = userDetailsManager.loadUserByUsername(req.username());
        if (!passwordEncoder.matches(req.password(), user.getPassword())) {
            return ResponseEntity.status(401).body("비밀번호가 일치하지 않습니다.");
        }

        return ResponseEntity.ok(jwtUtil.createToken(req.username()));
    }

    @GetMapping("/posts")
    public Page<Post> getPosts(@PageableDefault(size = 5) Pageable pageable) {
        return postService.getAllPosts(pageable);
    }

    @GetMapping("/posts/{id}")
    public ResponseEntity<Post> getPost(@PathVariable Long id) {
        return ResponseEntity.ok(postService.getPost(id));
    }
}