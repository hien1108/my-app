"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeftIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useRouter, useParams } from "next/navigation";
import Cookies from "js-cookie";
import { API_BASE_URL } from "@/app/config/env";

export default function EditPostPage() {
    const router = useRouter();
    const params = useParams<{ id: string }>();
    const postId = params?.id;

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const [oldImage, setOldImage] = useState<string>("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string>("");

    const [loading, setLoading] = useState(false);
    const [initLoading, setInitLoading] = useState(true);

    useEffect(() => {
        if (!postId) return;

        const token = Cookies.get("auth-access-token");
        if (!token) {
            router.push("/login");
            return;
        }

        const fetchPost = async () => {
            try {
                const res = await fetch(
                    `${API_BASE_URL}/api/v1/posts/get-detail/${postId}`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                        cache: "no-store",
                    }
                );

                if (!res.ok) throw new Error("Fetch failed");

                const json = await res.json();
                const post = json?.data;

                setTitle(post?.title ?? "");
                setContent(post?.content ?? "");

                if (Array.isArray(post?.images)) {
                    setOldImage(post.images[0] || "");
                } else if (typeof post?.images === "string") {
                    setOldImage(post.images);
                }
            } catch (err) {
                alert("Không tải được bài viết");
                router.push("/blog");
            } finally {
                setInitLoading(false);
            }
        };

        fetchPost();
    }, [postId, router]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async () => {
        if (!postId || loading) return;

        const token = Cookies.get("auth-access-token");
        if (!token) {
            router.push("/login");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("title", title.trim());
            formData.append("content", content.trim());
            if (imageFile) formData.append("images", imageFile);

            const res = await fetch(
                `${API_BASE_URL}/api/v1/posts/edit/${postId}`,
                {
                    method: "PATCH",
                    headers: { Authorization: `Bearer ${token}` },
                    body: formData,
                }
            );

            if (!res.ok) throw new Error();

            // ✅ Sau khi lưu cũng quay về bài viết
            router.push("/blog");
        } catch {
            alert("Sửa bài viết thất bại");
        } finally {
            setLoading(false);
        }
    };

    if (initLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Đang tải bài viết...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-green-50 flex justify-center py-10">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow">
                {/* HEADER */}
                <div className="flex items-center gap-3 px-5 py-4 border-b">
                    <button onClick={() => router.push("/blog")}>
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <h1 className="text-lg font-semibold">
                        Chỉnh sửa bài viết
                    </h1>
                </div>

                {/* FORM */}
                <div className="px-5 py-4 space-y-4">
                    <input
                        type="text"
                        placeholder="Tiêu đề bài viết..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-lg outline-none"
                    />

                    <textarea
                        placeholder="Mô tả chi tiết về vấn đề cây trồng..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={5}
                        className="w-full resize-none outline-none"
                    />

                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <PhotoIcon className="w-5 h-5" />
                            Thay ảnh (tuỳ chọn)
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>

                    {(preview || oldImage) && (
                        <div className="relative w-full h-48 rounded-xl overflow-hidden">
                            <Image
                                src={preview || oldImage}
                                alt="Preview"
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                </div>

                <div className="px-5 py-4 border-t">
                    <button
                        onClick={handleSubmit}
                        disabled={!title.trim() || !content.trim() || loading}
                        className={`w-full py-3 rounded-xl text-white font-semibold
                            ${loading
                                ? "bg-gray-300"
                                : "bg-green-500 hover:bg-green-600"
                            }`}
                    >
                        {loading ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                </div>
            </div>
        </div>
    );
}



