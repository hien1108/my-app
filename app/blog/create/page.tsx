"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { API_BASE_URL } from "@/app/config/env";

export default function CreatePostPage() {
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string>("");

    const [loading, setLoading] = useState(false);

    /* ================= HANDLE FILE ================= */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    };

    /* ================= SUBMIT ================= */
    const handleSubmit = async () => {
        if (!title.trim() || !content.trim() || loading) return;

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

            // ✅ backend thường nhận "images"
            if (imageFile) {
                formData.append("images", imageFile);
            }

            const res = await fetch(
                `${API_BASE_URL}/api/v1/posts/create`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        // ❌ KHÔNG set Content-Type khi dùng FormData
                    },
                    body: formData,
                }
            );

            if (!res.ok) {
                const text = await res.text();
                console.error("Create error:", text);
                throw new Error("Create failed");
            }

            router.push("/blog");
        } catch (err) {
            console.error("Lỗi tạo bài viết:", err);
            alert("Tạo bài viết thất bại");
        } finally {
            setLoading(false);
        }
    };

    /* ================= UI ================= */
    return (
        <div className="min-h-screen bg-green-50 flex justify-center py-10">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow">
                {/* HEADER */}
                <div className="flex items-center gap-3 px-5 py-4 border-b">
                    <button onClick={() => router.back()}>
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <h1 className="text-lg font-semibold">
                        Tạo bài viết mới
                    </h1>
                </div>

                {/* FORM */}
                <div className="px-5 py-4 space-y-4">
                    <input
                        type="text"
                        placeholder="Tiêu đề bài viết..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-lg placeholder-gray-400 outline-none"
                    />

                    <textarea
                        placeholder="Mô tả chi tiết về vấn đề cây trồng..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={5}
                        className="w-full resize-none placeholder-gray-400 outline-none"
                    />

                    {/* UPLOAD IMAGE */}
                    <div>
                        <label className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                            <PhotoIcon className="w-5 h-5" />
                            Tải ảnh/video từ máy.
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="w-full text-sm"
                        />
                    </div>

                    {/* PREVIEW */}
                    {preview && (
                        <div className="relative w-full h-48 rounded-xl overflow-hidden">
                            <Image
                                src={preview}
                                alt="Preview"
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                </div>

                {/* SUBMIT */}
                <div className="px-5 py-4 border-t">
                    <button
                        onClick={handleSubmit}
                        disabled={!title.trim() || !content.trim() || loading}
                        className={`w-full py-3 rounded-xl font-semibold text-white transition
                            ${title.trim() && content.trim() && !loading
                                ? "bg-green-500 hover:bg-green-600"
                                : "bg-gray-300 cursor-not-allowed"
                            }`}
                    >
                        {loading ? "Đang đăng..." : "Đăng bài"}
                    </button>
                </div>
            </div>
        </div>
    );
}
