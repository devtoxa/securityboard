package com.example.api_server.service;

import com.example.api_server.dto.PostRequest;
import com.example.api_server.entity.Post;
import com.example.api_server.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PostService {

    private final PostRepository postRepository;
    // 1. 전체 목록 페이징 조회 (최신순)
    public Page<Post> getAllPosts(Pageable pageable) {
        return postRepository.findAllByOrderByIdDesc(pageable);
    }
    // 1. 전체 목록 조회 (최신순)
    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByIdDesc();
    }

    // 2. 단건 상세 조회
    public Post getPost(Long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "게시글을 찾을 수 없습니다."));
    }

    // 3. 게시글 작성
    @Transactional
    public Post createPost(PostRequest req, String username) {
        if (req.title() == null || req.title().isBlank() || req.content() == null || req.content().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "제목과 내용을 모두 입력하세요.");
        }

        Post post = Post.builder()
                .title(req.title())
                .content(req.content())
                .author(username)
                .build();

        return postRepository.save(post);
    }

    // 4. 게시글 수정 (본인 글만 가능)
    @Transactional
    public Post updatePost(Long id, PostRequest req, String username) {
        if (req.title() == null || req.title().isBlank() || req.content() == null || req.content().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "제목과 내용을 모두 입력하세요.");
        }

        Post post = getPost(id);

        if (!post.getAuthor().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "본인이 작성한 글만 수정할 수 있습니다.");
        }

        post.update(req.title(), req.content());
        return post;
    }

    // 5. 게시글 삭제 (본인 글만 가능)
    @Transactional
    public void deletePost(Long id, String username) {
        Post post = getPost(id);

        if (!post.getAuthor().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "본인이 작성한 글만 삭제할 수 있습니다.");
        }

        postRepository.delete(post);
    }
}