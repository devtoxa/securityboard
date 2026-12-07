package com.example.api_server;


import com.example.api_server.dto.SignupRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {
    private final JdbcUserDetailsManager userDetailsManager;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    // 회원가입
    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest req) {
        if (req.username() == null || req.username().isBlank() || req.password() == null || req.password().isBlank()) {
            return "아이디와 비밀번호를 모두 입력하세요.";
        }
        if (userDetailsManager.userExists(req.username())) {
            return "이미 존재하는 아이디입니다.";
        }

        UserDetails user = User.builder().username(req.username()).password(passwordEncoder.encode(req.password())).roles("USER").build();

        userDetailsManager.createUser(user);
        return "회원가입 완료: " + req.username();
    }

    //로그인 부분은 직접 커스터마이징하는 것이 맞고,
    // 스프링 기본 로그인 페이지(http://localhost:8080/login)는 이제 더 이상 사용하지 않습니다.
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

    // 전체 게시글 목록 조회
    @GetMapping("/posts")
    public String getPosts() {
        return "누구나 볼 수 있는 게시글 목록";
    }
}
