import { create } from "zustand";

export interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: string;
}

interface PostStore {
    posts: Post[];
    selectedPost: Post | null;
    fetchPosts: () => Promise<void>;
    fetchPost: (id: number) => Promise<void>;
    clearSelectedPost: () => void;
    createPost: (title: string, content: string) => Promise<boolean>;
    updatePost: (id: number, title: string, content: string) => Promise<boolean>;
    deletePost: (id: number) => Promise<boolean>;
}

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

export const usePostStore = create<PostStore>((set, get) => ({
    posts: [],
    selectedPost: null,

    fetchPosts: async () => {
        const res = await fetch("/api/public/posts");
        if (res.ok) {
            const data = await res.json();
            set({ posts: data });
        }
    },

    fetchPost: async (id) => {
        const res = await fetch(`/api/public/posts/${id}`);
        if (res.ok) {
            const data = await res.json();
            set({ selectedPost: data });
        }
    },

    clearSelectedPost: () => set({ selectedPost: null }),

    createPost: async (title, content) => {
        const res = await fetch("/api/user/posts", {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify({ title, content }),
        });
        if (res.ok) {
            alert("새 글이 작성되었습니다.");
            await get().fetchPosts();
            return true;
        }
        alert("글 작성에 실패했습니다. (제목/내용 및 로그인 상태를 확인하세요)");
        return false;
    },

    updatePost: async (id, title, content) => {
        const res = await fetch(`/api/user/posts/${id}`, {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify({ title, content }),
        });
        if (res.ok) {
            alert("글이 수정(업데이트)되었습니다.");
            const updated = await res.json();
            set({ selectedPost: updated });
            await get().fetchPosts();
            return true;
        }
        alert("글 수정에 실패했습니다. (본인 글만 수정할 수 있습니다)");
        return false;
    },

    deletePost: async (id) => {
        const res = await fetch(`/api/user/posts/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (res.ok) {
            alert("글이 삭제되었습니다.");
            set({ selectedPost: null });
            await get().fetchPosts();
            return true;
        }
        alert("글 삭제에 실패했습니다.");
        return false;
    },
}));