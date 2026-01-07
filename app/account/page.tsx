"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

interface User {
    _id: string;
    email: string;
    fullName?: string;
    role?: string;
    avatar?: string;
}

export default function AccountPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const updated = searchParams.get("updated");

    const { logout } = useAuth(); // ✅ dùng context
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    const fetchProfile = async () => {
        const token = Cookies.get("auth-access-token");

        if (!token) {
            router.push("/login");
            return;
        }

        try {
            const res = await fetch(
                `${API_BASE_URL}/api/v1/users/profile/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    cache: "no-store",
                }
            );

            if (!res.ok) throw new Error();

            const data = await res.json();
            setUser(data.data);
        } catch {
            Cookies.remove("auth-access-token");
            router.push("/login");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [updated]);

    // ✅ LOGOUT CHUẨN: gọi API + update context
    const handleLogout = async () => {
        const token = Cookies.get("auth-access-token");

        try {
            if (token) {
                await fetch(`${API_BASE_URL}/api/v1/auth/logout`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            }
        } catch (err) {
            console.error("Logout API error", err);
        } finally {
            // ✅ quan trọng: gọi context logout
            await logout();
            router.push("/login");
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Đang tải thông tin...</p>;
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-green-50 p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">

                <h1 className="text-2xl font-bold mb-6">
                    Tài khoản của tôi
                </h1>

                <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 relative rounded-full overflow-hidden border">
                        <Image
                            src={user.avatar || "/user.jpg"}
                            alt="Avatar"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold">
                            {user.fullName || "Người dùng"}
                        </h2>

                        <p className="text-gray-600">{user.email}</p>

                        <p className="text-gray-500 text-sm">
                            Vai trò: {user.role || "User"}
                        </p>

                        <button
                            onClick={() => router.push("/account/edit")}
                            className="mt-2 bg-green-500 text-white px-4 py-1 rounded-lg"
                        >
                            Chỉnh sửa thông tin
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-green-100 p-4 rounded-lg text-center">
                        <p className="text-xl font-bold">5</p>
                        <p className="text-sm text-gray-600">Cây đã xem</p>
                    </div>

                    <div className="bg-green-100 p-4 rounded-lg text-center">
                        <p className="text-xl font-bold">3</p>
                        <p className="text-sm text-gray-600">Bệnh đã tra cứu</p>
                    </div>

                    <div className="bg-green-100 p-4 rounded-lg text-center">
                        <p className="text-xl font-bold">Active</p>
                        <p className="text-sm text-gray-600">Trạng thái</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-6 py-2 rounded-lg"
                >
                    Đăng xuất
                </button>

            </div>
        </div>
    );
}
