"use client";

import Image from "next/image";
import {
    HeartIcon,
    ChatBubbleOvalLeftIcon,
    EllipsisHorizontalIcon,
    PencilIcon,
    TrashIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import LikeUsersModal from "@/app/components/LikeUser";

/* ================= TYPES ================= */
interface User {
    fullName?: string;
    avatar?: string;
    userId?: number;
}

interface Post {
    _id: string;
    postId: number;
    content: string;
    images?: string[];
    createdAt: string;
    likesCount: number;
    isLiked: boolean;
    commentsCount: number;
    uploadBy?: User;
}

export default function BlogPage() {
    const router = useRouter();

    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const [showLikes, setShowLikes] = useState(false);
    const [activePostId, setActivePostId] = useState<number | null>(null);
    const [menuOpen, setMenuOpen] = useState<number | null>(null);

    const [currentUser, setCurrentUser] = useState<User | null>(null);

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    /* ================= AVATAR HELPER ================= */
    const renderAvatar = (
        user?: User | null,
        size: number = 40
    ) => {
        if (user?.avatar) {
            return (
                <Image
                    src={user.avatar}
                    alt="avatar"
                    width={size}
                    height={size}
                    className="rounded-full object-cover"
                />
            );
        }

        const letter =
            user?.fullName?.charAt(0)?.toUpperCase() || "U";

        return (
            <div
                className="rounded-full bg-green-600 text-white flex items-center justify-center font-semibold"
                style={{ width: size, height: size }}
            >
                {letter}
            </div>
        );
    };

    /* ================= FETCH CURRENT USER ================= */
    useEffect(() => {
        const token = Cookies.get("auth-access-token");
        if (!token) return;

        fetch(`${API_BASE_URL}/api/v1/user/profile/me`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((res) => setCurrentUser(res?.data || null))
            .catch(() => setCurrentUser(null));
    }, [API_BASE_URL]);

    /* ================= FETCH POSTS ================= */
    useEffect(() => {
        const fetchPosts = async () => {
            const token = Cookies.get("auth-access-token");
            if (!token) {
                router.push("/login");
                return;
            }

            try {
                const res = await fetch(
                    `${API_BASE_URL}/api/v1/posts?page=1&limit=10`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                if (!res.ok) throw new Error("Fetch posts failed");

                const json = await res.json();
                setPosts(json?.data?.items || []);
            } catch (err) {
                console.error("Lỗi load bài viết:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [API_BASE_URL, router]);

    /* ================= LIKE ================= */
    const handleLike = async (postId: number) => {
        const token = Cookies.get("auth-access-token");
        if (!token) return;

        setPosts((prev) =>
            prev.map((p) =>
                p.postId === postId
                    ? {
                        ...p,
                        isLiked: !p.isLiked,
                        likesCount: p.isLiked
                            ? Math.max(p.likesCount - 1, 0)
                            : p.likesCount + 1,
                    }
                    : p
            )
        );

        await fetch(`${API_BASE_URL}/api/v1/posts/${postId}/like`, {
            method: "PATCH",
            headers: { Authorization: `Bearer ${token}` },
        });
    };

    /* ================= DELETE ================= */
    const handleDelete = async (postId: number) => {
        const token = Cookies.get("auth-access-token");
        if (!token) return;

        if (!confirm("Bạn có chắc muốn xóa bài viết này?")) return;

        await fetch(`${API_BASE_URL}/api/v1/posts/${postId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        });

        setPosts((prev) => prev.filter((p) => p.postId !== postId));
    };

    return (
        <section className="w-full bg-green-50 py-8">
            <div className="max-w-3xl mx-auto px-4">

                {/* ===== CREATE POST ===== */}
                <div className="bg-white rounded-xl shadow border mb-8 overflow-hidden">
                    <div
                        onClick={() => router.push("/blog/create")}
                        className="flex items-center gap-3 p-4 cursor-pointer"
                    >
                        {renderAvatar(currentUser, 44)}

                        <div className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-gray-500 hover:bg-gray-200">
                            Bạn đang nghĩ gì?
                        </div>
                    </div>

                    <button
                        onClick={() => router.push("/blog/create")}
                        className="w-full py-3 border-t text-green-700 font-medium hover:bg-green-50"
                    >
                        + Đăng bài viết về bệnh cây của bạn
                    </button>

                </div>
                <h2 className="text-center text-gray-400 text-xl">Các bài viết về cây trồng</h2>
                <p className="text-gray-400 text-center">Khám phá những bài viết mới nhất về chăm sóc cây trồng, phòng trừ sâu bệnh và các mẹo làm vườn hữu ích.</p>
                {loading && (
                    <p className="text-center text-gray-500">
                        Đang tải bài viết...
                    </p>
                )}

                {!loading &&
                    posts.map((post) => (
                        <div
                            key={post._id}
                            className="bg-white rounded-2xl shadow border mb-6"
                        >
                            {/* ===== HEADER ===== */}
                            <div className="flex justify-between items-center p-4 relative">
                                <div className="flex items-center gap-3">
                                    {renderAvatar(post.uploadBy, 40)}

                                    <div>
                                        <p className="font-semibold text-sm">
                                            {post.uploadBy?.fullName ||
                                                "Người dùng"}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(
                                                post.createdAt
                                            ).toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() =>
                                        setMenuOpen(
                                            menuOpen === post.postId
                                                ? null
                                                : post.postId
                                        )
                                    }
                                    className="p-2 rounded-full hover:bg-gray-100"
                                >
                                    <EllipsisHorizontalIcon className="w-5 h-5" />
                                </button>

                                {menuOpen === post.postId && (
                                    <div className="absolute right-4 top-14 bg-white border rounded shadow w-40 z-20">
                                        <button
                                            onClick={() =>
                                                router.push(
                                                    `/blog/edit/${post.postId}`
                                                )
                                            }
                                            className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100"
                                        >
                                            <PencilIcon className="w-4 h-4" />
                                            Sửa bài viết
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(post.postId)
                                            }
                                            className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50"
                                        >
                                            <TrashIcon className="w-4 h-4" />
                                            Xóa bài viết
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* ===== CONTENT ===== */}
                            <div className="px-4 pb-3 text-sm text-gray-700 whitespace-pre-line">
                                {post.content}
                            </div>

                            {post.images?.[0] && (
                                <Image
                                    src={post.images[0]}
                                    alt="Ảnh bài viết"
                                    width={800}
                                    height={600}
                                    className="w-full object-cover"
                                />
                            )}

                            {/* ===== FOOTER ===== */}
                            <div className="px-4 py-3 border-t">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span
                                        onClick={() => {
                                            setActivePostId(post.postId);
                                            setShowLikes(true);
                                        }}
                                        className="cursor-pointer hover:underline"
                                    >
                                        ❤️ {post.likesCount}
                                    </span>

                                    <span
                                        onClick={() =>
                                            router.push(`/blog/${post.postId}`)
                                        }
                                        className="cursor-pointer hover:underline"
                                    >
                                        {post.commentsCount} bình luận
                                    </span>
                                </div>

                                <div className="flex justify-around mt-3 pt-3 border-t">
                                    <button
                                        onClick={() =>
                                            handleLike(post.postId)
                                        }
                                        className={`flex items-center gap-1 font-medium ${post.isLiked
                                            ? "text-red-500"
                                            : "text-gray-600 hover:text-red-500"
                                            }`}
                                    >
                                        {post.isLiked ? (
                                            <HeartSolid className="w-5 h-5" />
                                        ) : (
                                            <HeartIcon className="w-5 h-5" />
                                        )}
                                        Thích
                                    </button>

                                    <button
                                        onClick={() =>
                                            router.push(`/blog/${post.postId}`)
                                        }
                                        className="flex items-center gap-1 text-gray-600 hover:text-green-600"
                                    >
                                        <ChatBubbleOvalLeftIcon className="w-5 h-5" />
                                        Bình luận
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                {showLikes && activePostId && (
                    <LikeUsersModal
                        postId={activePostId}
                        onClose={() => setShowLikes(false)}
                    />
                )}
            </div>
        </section>
    );
}
