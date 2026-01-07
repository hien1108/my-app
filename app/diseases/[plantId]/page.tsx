"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Cookies from "js-cookie";

interface Disease {
    _id: string;
    diseaseId: number;
    name: string;
    symptoms: string;
    treatment: string;
    images?: string[];
}

export default function DiseaseByPlantPage() {
    const { plantId } = useParams<{ plantId: string }>();

    const [diseases, setDiseases] = useState<Disease[]>([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

    useEffect(() => {
        if (!plantId) return;

        const token = Cookies.get("auth-access-token");

        if (!token) {
            setError("Vui lòng đăng nhập để xem bệnh cây");
            setLoading(false);
            return;
        }

        const fetchDiseases = async () => {
            try {
                const res = await fetch(
                    `${API_BASE_URL}/api/v1/diseases/by-plant?plantId=${plantId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                if (!res.ok) throw new Error();

                const data = await res.json();
                setDiseases(data?.data?.items || []);
            } catch {
                setError("Không thể tải danh sách bệnh");
            } finally {
                setLoading(false);
            }
        };

        fetchDiseases();
    }, [plantId]);

    // ✅ SEARCH LOGIC
    const filteredDiseases = diseases.filter((disease) =>
        disease.name.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <section className="min-h-screen bg-green-50 py-16">
            <div className="container mx-auto px-6 md:px-12">
                <h1 className="text-3xl font-bold text-center mb-10">
                    Danh sách bệnh
                </h1>

                {/* SEARCH */}
                <div className="max-w-md mx-auto mb-10">
                    <input
                        type="text"
                        placeholder="🔍 Tìm kiếm bệnh..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400"
                    />
                </div>

                {loading && (
                    <p className="text-center text-gray-500">
                        Đang tải dữ liệu...
                    </p>
                )}

                {error && (
                    <p className="text-center text-red-500">
                        {error}
                    </p>
                )}

                {!loading && !error && filteredDiseases.length === 0 && (
                    <p className="text-center text-gray-500">
                        Không tìm thấy bệnh phù hợp
                    </p>
                )}

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredDiseases.map((disease) => (
                        <div
                            key={disease._id}
                            className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500"
                        >
                            <h3 className="text-xl font-semibold mb-2">
                                {disease.name}
                            </h3>

                            <p className="text-gray-600 text-sm mb-3 line-clamp-4">
                                {disease.symptoms}
                            </p>

                            <a
                                href={`/diseases/detail/${disease.diseaseId}`}
                                className="text-green-600 font-medium hover:underline"
                            >
                                Tìm hiểu chi tiết →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

