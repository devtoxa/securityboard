import { create } from "zustand";

const API = "http://localhost:8080";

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
        fetch(`${API}/api/public/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        })
            .then((res) => res.text())
            .then((msg) => alert(msg));
    },

    login: (username, password) => {
        fetch(`${API}/login`, {
            method: "POST",
            body: new URLSearchParams({ username, password }),
            credentials: "include",
        }).then((res) => {
            if (res.ok) set({ username });
            else alert("로그인 실패");
        });
    },

    logout: () => {
        fetch(`${API}/logout`, { method: "POST", credentials: "include" }).then(() =>
            set({ username: null })
        );
    },

    checkAuth: () => {
        fetch(`${API}/api/user/me`, { credentials: "include" })
            .then((res) => (res.ok ? res.text() : null))
            .then((text) =>
                set({ username: text ? text.replace("로그인한 사용자: ", "") : null })
            );
    },
}));