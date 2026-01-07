"use client";

import Image from "next/image";
import {
    ArrowLeftIcon,
    HeartIcon,
    ChatBubbleLeftIcon,
    PaperAirplaneIcon,
    EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { API_BASE_URL } from "@/app/config/env";

interface User {
    _id: string;
    userId: number;
    fullName: string;
}

interface Post {
    _id: string;
    postId: number;
    content: string;
    images?: string[];
    createdAt: string;
    likesCount: number;
    commentsCount: number;
    isLiked?: boolean;
    uploadBy?: User;
}

interface Comment {
    _id: string;
    commentId: number;
    userId: number;
    postId: number;
    content: string;
    images: string[];
    createdAt: string;
}

export default function BlogDetailPage() {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const postIdFromUrl = Number(params.id);

    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loadingComments, setLoadingComments] = useState(false);
    const [commentInput, setCommentInput] = useState("");
    const [submittingComment, setSubmittingComment] = useState(false);

    useEffect(() => {
        if (!postIdFromUrl || isNaN(postIdFromUrl)) return;
        const initData = async () => {
            setLoading(true);
            await Promise.all([fetchPost(), fetchComments()]);
            setLoading(false);
        };
        initData();
    }, [postIdFromUrl]);

    const fetchPost = async () => {
        try {
            const token = Cookies.get("auth-access-token");
            const res = await fetch(`${API_BASE_URL}/api/v1/posts/get-detail/${postIdFromUrl}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            const json = await res.json();
            if (json.statusCode === 200) setPost(json.data);
        } catch (err) { console.error(err); }
    };

    const fetchComments = async () => {
        setLoadingComments(true);
        try {
            const token = Cookies.get("auth-access-token");
            const res = await fetch(
                `${API_BASE_URL}/api/v1/comments/by-post/${postIdFromUrl}?page=1&limit=50`,
                { headers: token ? { Authorization: `Bearer ${token}` } : undefined }
            );
            const json = await res.json();
            if (json.statusCode === 200) setComments(json.data.items || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingComments(false);
        }
    };

    const handleSendComment = async () => {
        if (!commentInput.trim() || !post) return;

        const token = Cookies.get("auth-access-token");
        console.log("postId:", post.postId);
        console.log("token:", token);

        if (!token) return router.push("/login");

        setSubmittingComment(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/v1/comments/create/${post.postId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "accept": "*/*",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ content: commentInput.trim(), images: [] }),
            });

            const json = await res.json();
            console.log("Response:", json);

            if (res.ok || json.statusCode === 201) {
                setCommentInput("");
                await fetchComments();
                setPost({ ...post, commentsCount: (post.commentsCount || 0) + 1 });
            } else {
                alert(`Lỗi từ Server: ${json.message}`);
            }
        } catch (err) {
            console.error(err);
            alert("Lỗi kết nối mạng");
        } finally {
            setSubmittingComment(false);
        }
    };

    const handleLike = async () => {
        if (!post) return;
        const token = Cookies.get("auth-access-token");
        if (!token) return router.push("/login");
        try {
            const res = await fetch(`${API_BASE_URL}/api/v1/posts/${post.postId}/like`, {
                method: "PATCH",
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const json = await res.json();
                setPost({
                    ...post,
                    isLiked: json.data.liked,
                    likesCount: json.data.liked ? post.likesCount + 1 : Math.max(post.likesCount - 1, 0),
                });
            }
        } catch (err) { console.error(err); }
    };

    const handleDeleteComment = async (commentId: number) => {
        const confirmDelete = confirm("Bạn có chắc muốn xóa bình luận này?");
        if (!confirmDelete) return;

        const token = Cookies.get("auth-access-token");
        if (!token) return router.push("/login");

        try {
            const res = await fetch(`${API_BASE_URL}/api/v1/comments/delete/${commentId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                setComments(comments.filter((c) => c.commentId !== commentId));
                setPost({ ...post!, commentsCount: (post!.commentsCount || 1) - 1 });
            } else {
                const json = await res.json();
                alert(`Xóa thất bại: ${json.message}`);
            }
        } catch (err) {
            console.error(err);
            alert("Lỗi kết nối mạng");
        }
    };

    if (loading) return <div className="p-10 text-center">Đang tải...</div>;
    if (!post) return <div className="p-10 text-center">Không thấy bài viết</div>;

    return (
        <section className="min-h-screen bg-white max-w-2xl mx-auto pb-24 border-x">
            <div className="sticky top-0 bg-white/90 backdrop-blur-sm p-4 border-b flex items-center gap-4 z-50">
                <button onClick={() => router.back()}><ArrowLeftIcon className="w-6 h-6" /></button>
                <h1 className="font-bold">Chi tiết</h1>
            </div>

            <div className="p-4">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold">
                        {post.uploadBy?.fullName?.[0] || "A"}
                    </div>
                    <div>
                        <p className="font-bold text-sm">{post.uploadBy?.fullName}</p>
                        <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleString()}</p>
                    </div>
                </div>
                <p className="mb-4 text-gray-800">{post.content}</p>
                {post.images?.[0] && (
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border">
                        <Image src={post.images[0]} alt="img" fill className="object-cover" />
                    </div>
                )}
                <div className="flex gap-6 py-3 border-y border-gray-50 text-gray-500">
                    <button onClick={handleLike} className={`flex items-center gap-1 ${post.isLiked ? 'text-red-500' : ''}`}>
                        {post.isLiked ? <HeartSolid className="w-5 h-5" /> : <HeartIcon className="w-5 h-5" />}
                        {post.likesCount}
                    </button>
                    <div className="flex items-center gap-1"><ChatBubbleLeftIcon className="w-5 h-5" /> {post.commentsCount}</div>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {loadingComments ? (
                    <p className="text-center text-gray-400">Đang tải bình luận...</p>
                ) : comments.length === 0 ? (
                    <p className="text-center text-gray-400">Chưa có bình luận nào</p>
                ) : (
                    comments.map((c) => (
                        <div key={c._id} className="flex gap-3 relative group">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-400 font-bold shrink-0">
                                ID:{c.userId}
                            </div>
                            <div className="flex-1">
                                <div className="bg-gray-100 rounded-2xl px-4 py-2 relative">
                                    <p className="text-sm">{c.content}</p>
                                    <button
                                        onClick={() => handleDeleteComment(c.commentId)}
                                        className="absolute top-1 right-1 p-1 opacity-0 group-hover:opacity-100 hover:bg-gray-200 rounded-full transition"
                                        title="Xóa bình luận"
                                    >
                                        <EllipsisHorizontalIcon className="w-4 h-4 text-gray-500" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex justify-center shadow-lg">
                <div className="w-full max-w-2xl flex items-center gap-2">
                    <input
                        type="text"
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                        placeholder="Bình luận công khai..."
                        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-green-500"
                    />
                    <button
                        onClick={handleSendComment}
                        disabled={!commentInput.trim() || submittingComment}
                        className="p-2 text-green-600 disabled:text-gray-300"
                    >
                        <PaperAirplaneIcon className="w-6 h-6 transition-transform active:scale-90" />
                    </button>
                </div>
            </div>
        </section>
    );
}
