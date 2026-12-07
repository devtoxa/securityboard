import { create } from "zustand";

interface AuthStore {
  username: string | null;
  signup: (username: string, password: string) => void;
  login: (username: string, password: string) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  username: null,

  signup: (username, password) => {
    fetch("/api/public/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.text())
      .then((msg) => alert(msg));
  },

  login: (username, password) => {
    fetch("/api/public/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }).then((res) => {
      if (res.ok) {
        res.text().then((token) => {
          localStorage.setItem("token", token);
          set({ username });
        });
      } else {
        res.text().then((msg) => alert(msg || "로그인 실패"));
      }
    });
  },

  logout: async () => {
    const token = localStorage.getItem("token");
    if (token) {
      await fetch("/api/public/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => { }); // 네트워크 오류가 나더라도 로컬 로그아웃은 진행
    }
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    set({ username: null });
    alert("로그아웃 되었습니다.");
  },

  checkAuth: () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ username: null });
      return;
    }

    fetch("/api/user/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.text() : null))
      .then((text) => {
        if (!text) localStorage.removeItem("token");
        set({ username: text ? text.replace("로그인한 사용자: ", "") : null });
      });
  },
}));