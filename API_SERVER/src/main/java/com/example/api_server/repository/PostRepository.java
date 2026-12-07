package com.example.api_server.repository;

import com.example.api_server.entity.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {
    // 최신순 목록 조회용
    List<Post> findAllByOrderByIdDesc();

    //페이징처리 조회용
    Page<Post> findAllByOrderByIdDesc(Pageable pageable);
}