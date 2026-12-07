package com.example.api_server;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@RequiredArgsConstructor
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final JdbcUserDetailsManager userDetailsManager;

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {

        // 1. 요청 헤더에서 Authorization 값 꺼내기
        String header = req.getHeader("Authorization");

        // 2. "Bearer "로 시작하는 토큰이 있으면 검증 진행
        if (header != null && header.startsWith("Bearer ")) {
            try {
                String token = header.substring(7); // "Bearer " 7글자 제거
                String username = jwtUtil.getUsername(token); // 서명 및 만료 검증 후 아이디 추출
                UserDetails user = userDetailsManager.loadUserByUsername(username); // DB에서 유저·권한 조회

                // 3. 스프링 시큐리티에 "이 요청은 인증된 사용자"라고 등록
                var auth = new UsernamePasswordAuthenticationToken(user, null, user.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } catch (Exception ignored) {
                // 토큰이 만료되었거나 위조된 경우 인증 등록 없이 통과 -> 이후 @PreAuthorize에서 401 차단
            }
        }

        // 4. 다음 필터(컨트롤러)로 요청 넘기기
        chain.doFilter(req, res);
    }
}