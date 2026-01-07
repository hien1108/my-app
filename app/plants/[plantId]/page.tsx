"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface Disease {
    _id: string;
    name: string;
    symptoms?: string;
}

export default function DiseasesByPlantPage() {
    const { plantId } = useParams();
    const router = useRouter();

    const [diseases, setDiseases] = useState<Disease[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    useEffect(() => {
        const token = Cookies.get("auth-access-token");

        if (!token) {
            setError("Vui lòng đăng nhập");
            setLoading(false);
            return;
        }

        fetch(
            `${API_BASE_URL}/api/v1/diseases/by-plant?plantId=${plantId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then((res) => {
                if (!res.ok) throw new Error("Unauthorized");
                return res.json();
            })
            .then((data) => {
                setDiseases(data?.data?.items || []);
            })
            .catch(() => {
                setError("Không thể tải danh sách bệnh");
            })
            .finally(() => setLoading(false));
    }, [plantId, API_BASE_URL]);

    if (loading) {
        return <p className="text-center mt-20">Đang tải...</p>;
    }

    if (error) {
        return <p className="text-center text-red-500 mt-20">{error}</p>;
    }

    return (
        <div className="min-h-screen bg-green-50 p-8">
            <h1 className="text-2xl font-bold text-center mb-6">
                Danh sách bệnh
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {diseases.map((d) => (
                    <div
                        key={d._id}
                        className="bg-white p-6 rounded-xl shadow"
                    >
                        <h3 className="font-semibold">{d.name}</h3>

                        <p className="text-sm text-gray-600 mt-2">
                            {d.symptoms || "Chưa có thông tin"}
                        </p>

                        <button
                            onClick={() =>
                                router.push(`/diseases/detail/${d._id}`)
                            }
                            className="mt-4 text-green-600 hover:underline"
                        >
                            Xem chi tiết →
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

