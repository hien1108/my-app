"use client";

import { XMarkIcon, HeartIcon } from "@heroicons/react/24/solid";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

interface LikeUser {
    _id: string;
    userId: number;
    fullName: string;
    avatar?: string;
}

export default function LikesPage() {
    const router = useRouter();
    const params = useParams();

    const postId = Number(params?.id);

    const [likes, setLikes] = useState<LikeUser[]>([]);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    useEffect(() => {
        if (!postId || isNaN(postId)) return;

        const fetchLikedUsers = async () => {
            try {
                const token = Cookies.get("auth-access-token");
                if (!token) {
                    router.push("/login");
                    return;
                }

                const res = await fetch(
                    `${API_BASE_URL}/api/v1/posts/${postId}/liked-users?page=1&limit=20`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                if (!res.ok) throw new Error("Fetch liked users failed");

                const json = await res.json();
                setLikes(json?.data?.items || []);
            } catch (err) {
                console.error("Lỗi load lượt thích", err);
            } finally {
                setLoading(false);
            }
        };

        fetchLikedUsers();
    }, [postId, API_BASE_URL, router]);

    return (
        <div className="fixed inset-0 bg-white z-50 flex justify-center">
            <div className="w-full max-w-md">

                {/* HEADER */}
                <div className="flex items-center justify-between px-3 py-2 border-b">
                    <h2 className="font-semibold text-sm">Lượt thích</h2>
                    <button onClick={() => router.push(`/blog/${postId}`)}>
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* CONTENT */}
                {loading && (
                    <p className="text-center text-xs text-gray-500 py-4">
                        Đang tải lượt thích...
                    </p>
                )}

                {!loading && likes.length === 0 && (
                    <p className="text-center text-xs text-gray-400 py-4">
                        Chưa có lượt thích
                    </p>
                )}

                {!loading && likes.length > 0 && (
                    <div className="divide-y">
                        {likes.map((user) => (
                            <div
                                key={user._id}
                                className="flex items-center justify-between px-3 py-2"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-semibold">
                                        {user.fullName?.[0] || "U"}
                                    </div>

                                    <span className="text-sm text-gray-800">
                                        {user.fullName}
                                    </span>
                                </div>

                                <HeartIcon className="w-4 h-4 text-red-500" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
