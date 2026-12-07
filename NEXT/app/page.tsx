"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

export default function Home() {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const { username, signup, login, logout, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <main style={{ padding: 40 }}>
      {username ? (
        <>
          <p>{username}님 환영합니다</p>
          <button onClick={logout}>로그아웃</button>
        </>
      ) : (
        <>
          <input placeholder="아이디" value={id} onChange={(e) => setId(e.target.value)} />
          <input placeholder="비밀번호" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button onClick={() => signup(id, pw)}>회원가입</button>
          <button onClick={() => login(id, pw)}>로그인</button>
        </>
      )}
    </main>
  );
}