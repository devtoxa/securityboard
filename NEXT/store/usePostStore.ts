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
    page: number;
    totalPages: number;
    totalElements: number;
    fetchPosts: (page?: number) => Promise<void>;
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
    page: 0,
    totalPages: 0,
    totalElements: 0,

    fetchPosts: async (page = 0) => {
        const res = await fetch(`/api/public/posts?page=${page}&size=5`);
        if (res.ok) {
            const data = await res.json();
            set({
                posts: data.content,             // 현재 페이지에 포함된 게시글 목록 배열 (Post[])
                page: data.number,               // 현재 페이지 번호 (0부터 시작하는 인덱스, 예: 0이 1페이지)
                totalPages: data.totalPages,     // 전체 페이지 수 (전체 글 수 ÷ 페이지당 글 수, 올림 처리)
                totalElements: data.totalElements, // DB에 저장된 전체 게시글 총 개수
            });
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
            await get().fetchPosts(0); // 새 글 등록 후 첫 페이지(최신)로 이동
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
            await get().fetchPosts(get().page); // 현재 페이지 유지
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
            const { page, posts } = get();
            // 현재 페이지의 마지막 글을 지웠고 이전 페이지가 있다면 한 페이지 앞으로 이동
            const nextPage = posts.length === 1 && page > 0 ? page - 1 : page;
            await get().fetchPosts(nextPage);
            return true;
        }
        alert("글 삭제에 실패했습니다.");
        return false;
    },
}));