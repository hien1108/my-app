"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Cookies from "js-cookie";
import Image from "next/image";

interface Disease {
    _id: string;
    name: string;
    description?: string;
    symptoms?: string;
    prevention?: string;
    images?: string[];
}

export default function DiseaseDetailPage() {
    const { diseasesId } = useParams();
    const [disease, setDisease] = useState<Disease | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentImage, setCurrentImage] = useState(0);

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    useEffect(() => {
        if (!diseasesId) return;

        const token = Cookies.get("auth-access-token");
        if (!token) {
            setError("Vui lòng đăng nhập để xem chi tiết bệnh");
            setLoading(false);
            return;
        }

        fetch(`${API_BASE_URL}/api/v1/diseases/${diseasesId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error("Unauthorized");
                return res.json();
            })
            .then((res) => {
                setDisease(res?.data || null);
                setCurrentImage(0);
            })
            .catch(() => {
                setError("Không thể tải nội dung chi tiết bệnh");
            })
            .finally(() => setLoading(false));
    }, [diseasesId, API_BASE_URL]);

    if (loading) {
        return <p className="text-center mt-20">Đang tải dữ liệu bệnh...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500 mt-20">{error}</p>;
    }

    if (!disease) {
        return <p className="text-center mt-20">Không tìm thấy bệnh</p>;
    }

    const images = disease.images || [];

    const prevImage = () => {
        setCurrentImage((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    const nextImage = () => {
        setCurrentImage((prev) =>
            prev === images.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div className="min-h-screen bg-[#f0fdf4] p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">

                {/* ===== TITLE ===== */}
                <h1 className="text-2xl font-bold text-gray-800 mb-4">
                    {disease.name}
                </h1>

                {/* ===== IMAGE SLIDER ===== */}
                {images.length > 0 && (
                    <div className="relative w-full h-64 rounded-lg overflow-hidden mb-6">
                        <Image
                            src={images[currentImage]}
                            alt={`${disease.name} ${currentImage + 1}`}
                            fill
                            className="object-contain"
                        />

                        {images.length > 1 && (
                            <>
                                {/* LEFT */}
                                <button
                                    onClick={prevImage}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center shadow"
                                >
                                    ‹
                                </button>

                                {/* RIGHT */}
                                <button
                                    onClick={nextImage}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-9 h-9 flex items-center justify-center shadow"
                                >
                                    ›
                                </button>

                                {/* DOTS */}
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                                    {images.map((_, index) => (
                                        <span
                                            key={index}
                                            className={`w-2 h-2 rounded-full ${index === currentImage
                                                    ? "bg-green-600"
                                                    : "bg-gray-300"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* ===== DESCRIPTION ===== */}
                <p className="text-gray-700 mb-4">
                    {disease.description || "Chưa có mô tả"}
                </p>

                {/* ===== SYMPTOMS ===== */}
                {disease.symptoms && (
                    <>
                        <h2 className="text-lg font-semibold mb-2">
                            Triệu chứng
                        </h2>
                        <p className="text-gray-700 mb-4">
                            {disease.symptoms}
                        </p>
                    </>
                )}

                {/* ===== PREVENTION ===== */}
                {disease.prevention && (
                    <>
                        <h2 className="text-lg font-semibold mb-2">
                            Phòng ngừa
                        </h2>
                        <p className="text-gray-700">
                            {disease.prevention}
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
