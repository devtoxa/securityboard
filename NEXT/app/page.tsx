"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";

export default function Home() {
  const { username, signup, login, logout, checkAuth } = useAuthStore();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(id, pw);
    setId("");
    setPw("");
  };

  const handleSignup = () => {
    signup(id, pw);
  };

  return (
    <main className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Security Blog</h1>

      {username ? (
        <div className="space-y-4">
          <p className="text-lg">
            환영합니다, <strong>{username}</strong>님
          </p>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            로그아웃
          </button>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            placeholder="아이디"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-blue-600 text-white rounded"
            >
              로그인
            </button>
            <button
              type="button"
              onClick={handleSignup}
              className="flex-1 py-2 bg-gray-600 text-white rounded"
            >
              회원가입
            </button>
          </div>
        </form>
      )}
    </main>
  );
}