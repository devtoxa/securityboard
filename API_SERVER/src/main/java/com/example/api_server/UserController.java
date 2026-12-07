package com.example.api_server;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/member")
@PreAuthorize("isAuthenticated()") // 이 컨트롤러의 모든 API는 로그인 필수
public class UserController {
    // 내 정보 확인
    @GetMapping("/me")
    public String myInfo(Authentication auth) {
        return "로그인한 사용자: " + auth.getName();
    }

    // 게시글 작성
    @PostMapping("/posts")
    public String writePost() {
        return "회원 전용 글 작성";
    }

    // 게시글 삭제 (특정 메서드만 더 높은 권한이 필요하면 덮어쓰기 가능)
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/posts/{id}")
    public String deletePost(@PathVariable Long id) {
        return "관리자 전용 글 삭제: " + id;
    }

}
