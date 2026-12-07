package com.example.api_server;

import com.example.api_server.dto.PostRequest;
import com.example.api_server.entity.Post;
import com.example.api_server.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final PostService postService;

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public String me(Authentication auth) {
        return "로그인한 사용자: " + auth.getName();
    }

    @PostMapping("/posts")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Post> createPost(@RequestBody PostRequest req, Authentication auth) {
        return ResponseEntity.ok(postService.createPost(req, auth.getName()));
    }

    @PutMapping("/posts/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Post> updatePost(
            @PathVariable Long id,
            @RequestBody PostRequest req,
            Authentication auth
    ) {
        return ResponseEntity.ok(postService.updatePost(id, req, auth.getName()));
    }

    @DeleteMapping("/posts/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Void> deletePost(@PathVariable Long id, Authentication auth) {
        postService.deletePost(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
    @PostMapping("/logout")
    public ResponseEntity<String> logout() {
        // Stateless JWT 방식이므로 서버 세션을 삭제할 필요 없이 성공 응답 반환
        return ResponseEntity.ok("로그아웃 되었습니다.");
    }
}