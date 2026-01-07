"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface Plant {
    _id: string;
    plantId: number;
    name: string;
    description?: string;
}

export default function PlantLibrary() {
    const router = useRouter();

    const [plants, setPlants] = useState<Plant[]>([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
    const token = Cookies.get("auth-access-token");

    useEffect(() => {
        const fetchPlants = async () => {
            if (!token) {
                setError("Vui lòng đăng nhập để xem danh sách cây trồng");
                setLoading(false);
                return;
            }

            try {
                const res = await fetch(
                    `${API_BASE_URL}/api/v1/plants?page=1&limit=6`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        cache: "no-store",
                    }
                );

                if (!res.ok) throw new Error("Unauthorized");

                const data = await res.json();
                setPlants(data?.data?.items || []);
            } catch (err) {
                setError("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại");
            } finally {
                setLoading(false);
            }
        };

        fetchPlants();
    }, [API_BASE_URL, token]);

    const filteredPlants = plants.filter((plant) =>
        plant.name.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
        <section className="w-full bg-green-50 py-16">
            <div className="container mx-auto px-6 md:px-12">

                <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-2">
                    Thư viện cây trồng
                </h2>

                <p className="text-center text-gray-600 max-w-2xl mx-auto mb-6">
                    Chọn cây trồng để xem danh sách các bệnh thường gặp
                </p>

                <div className="max-w-md mx-auto mb-10">
                    <input
                        type="text"
                        placeholder="🔍 Tìm kiếm cây trồng..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-400"
                    />
                </div>

                {loading && <p className="text-center">Đang tải...</p>}
                {error && <p className="text-center text-red-500">{error}</p>}

                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPlants.map((plant) => (
                        <div
                            key={plant._id}
                            className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500"
                        >
                            <span className="text-xs bg-green-100 px-3 py-1 rounded-full">
                                Mã cây: {plant.plantId}
                            </span>

                            <h3 className="text-xl font-semibold mt-2">
                                {plant.name}
                            </h3>

                            <p className="text-sm text-gray-600 mt-2">
                                {plant.description || "Chưa có mô tả"}
                            </p>

                            <button
                                onClick={() =>
                                    router.push(`/diseases/${plant.plantId}`)
                                }
                                className="mt-4 text-green-600 hover:underline"
                            >
                                Xem các bệnh →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
