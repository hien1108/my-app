"use client";

import { XMarkIcon, HeartIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

interface LikeUser {
    _id: string;
    userId: number;
    fullName: string;
    avatar?: string;
}

interface Props {
    postId: number;
    onClose: () => void;
}

export default function LikeUsersModal({ postId, onClose }: Props) {
    const [likes, setLikes] = useState<LikeUser[]>([]);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    useEffect(() => {
        const fetchLikedUsers = async () => {
            try {
                const token = Cookies.get("auth-access-token");
                if (!token) return;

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
    }, [postId, API_BASE_URL]);

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex justify-center items-center">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden">

                {/* HEADER */}
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <h2 className="font-semibold text-sm">Người đã thích</h2>
                    <button onClick={onClose}>
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* CONTENT */}
                <div className="max-h-[60vh] overflow-y-auto">
                    {loading && (
                        <p className="text-center text-xs text-gray-500 py-4">
                            Đang tải...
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
                                    className="flex items-center justify-between px-4 py-3"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold">
                                            {user.fullName?.[0] || "U"}
                                        </div>
                                        <span className="text-sm">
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
        </div>
    );
}
