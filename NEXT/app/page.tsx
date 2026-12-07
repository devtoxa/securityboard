"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { usePostStore } from "@/store/usePostStore";

export default function Home() {
  const { username, signup, login, logout, checkAuth } = useAuthStore();
  const {
    posts,
    selectedPost,
    page,
    totalPages,
    totalElements,
    fetchPosts,
    fetchPost,
    clearSelectedPost,
    createPost,
    updatePost,
    deletePost,
  } = usePostStore();

  const [auth, setAuth] = useState({ id: "", pw: "" });
  const [form, setForm] = useState({ title: "", content: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    checkAuth();
    fetchPosts(0);
  }, [checkAuth, fetchPosts]);

  const resetForm = () => {
    setEditingId(null);
    setForm({ title: "", content: "" });
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = editingId
      ? await updatePost(editingId, form.title, form.content)
      : await createPost(form.title, form.content);
    if (ok) resetForm();
  };

  return (
    <main style={{ maxWidth: 500, margin: "20px auto" }}>
      <h1>Security Board</h1>

      {/* 1. 인증 영역 */}
      {username ? (
        <p>
          <b>{username}</b>님{" "}
          <button onClick={() => { logout(); resetForm(); }}>로그아웃</button>
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            login(auth.id, auth.pw);
            setAuth({ id: "", pw: "" });
          }}
        >
          <input
            placeholder="아이디"
            value={auth.id}
            onChange={(e) => setAuth({ ...auth, id: e.target.value })}
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={auth.pw}
            onChange={(e) => setAuth({ ...auth, pw: e.target.value })}
          />
          <button type="submit">로그인</button>
          <button type="button" onClick={() => signup(auth.id, auth.pw)}>
            회원가입
          </button>
        </form>
      )}

      <hr />

      {/* 2. 글 작성 / 수정 공용 폼 */}
      {username && (
        <fieldset>
          <legend>{editingId ? "글 수정 (업데이트)" : "새 글 작성"}</legend>
          <form onSubmit={handlePostSubmit}>
            <div>
              <input
                placeholder="제목"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div>
              <textarea
                rows={4}
                placeholder="내용"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />
            </div>
            <button type="submit">{editingId ? "수정 완료" : "글 등록"}</button>
            {editingId && (
              <button type="button" onClick={resetForm}>
                수정 취소
              </button>
            )}
          </form>
        </fieldset>
      )}

      {/* 3. 상세 보기 (수정 중이면 반투명 유지) */}
      {selectedPost && (
        <fieldset
          style={{
            opacity: editingId ? 0.4 : 1,
            pointerEvents: editingId ? "none" : "auto",
          }}
        >
          <legend>상세 보기</legend>
          <h3>
            {selectedPost.title}{" "}
            <button onClick={clearSelectedPost}>닫기</button>
          </h3>
          <small>작성자: {selectedPost.author}</small>
          <p style={{ whiteSpace: "pre-wrap" }}>{selectedPost.content}</p>
          {username === selectedPost.author && (
            <div>
              <button
                onClick={() => {
                  setEditingId(selectedPost.id);
                  setForm({
                    title: selectedPost.title,
                    content: selectedPost.content,
                  });
                }}
              >
                수정
              </button>
              <button onClick={() => deletePost(selectedPost.id)}>삭제</button>
            </div>
          )}
        </fieldset>
      )}

      <hr />

      {/* 4. 글 목록 및 페이지네이션 */}
      <h3>글 목록 ({totalElements})</h3>
      <ul>
        {posts.map((post) => (
          <li
            key={post.id}
            onClick={() => {
              fetchPost(post.id);
              resetForm();
            }}
            style={{ cursor: "pointer" }}
          >
            {post.title} - <small>{post.author}</small>
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div>
          <button disabled={page === 0} onClick={() => fetchPosts(page - 1)}>
            이전
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              disabled={page === i}
              onClick={() => fetchPosts(i)}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => fetchPosts(page + 1)}
          >
            다음
          </button>
        </div>
      )}
    </main>
  );
}