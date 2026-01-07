"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface User {
    _id: string;
    email: string;
    fullName?: string;
    role?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function EditAccountPage() {
    const router = useRouter();
    const token = Cookies.get("auth-access-token");

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    // ================= LOAD PROFILE =================
    useEffect(() => {
        if (!token) {
            router.push("/login");
            return;
        }

        fetch(`${API_BASE_URL}/api/v1/users/profile/me`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        })
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((res) => {
                setUser(res.data);
            })
            .catch(() => {
                Cookies.remove("auth-access-token");
                router.push("/login");
            })
            .finally(() => setLoading(false));
    }, [router, token]);

    // ================= SAVE UPDATE =================
    const handleSave = async () => {
        if (!user || !token) return;

        setSaving(true);
        setMessage("");

        try {
            const res = await fetch(
                `${API_BASE_URL}/api/v1/users/me/edit`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        fullName: user.fullName,
                        email: user.email,
                    }),
                }
            );

            if (!res.ok) throw new Error();

            setMessage("✅ Cập nhật thông tin thành công");

            setTimeout(() => {
                router.push("/account?updated=1");
            }, 600);
        } catch {
            setMessage("❌ Cập nhật thất bại");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Đang tải dữ liệu...</p>;
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-green-50 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
                <h1 className="text-2xl font-bold mb-6">
                    Chỉnh sửa tài khoản
                </h1>

                <table className="w-full border border-gray-200 rounded-lg">
                    <tbody>
                        <tr className="border-b">
                            <td className="p-4 font-medium bg-gray-50 w-1/4">
                                Họ và tên
                            </td>
                            <td className="p-4">
                                <input
                                    value={user.fullName || ""}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            fullName: e.target.value,
                                        })
                                    }
                                    className="w-full border px-4 py-2 rounded-lg"
                                />
                            </td>
                        </tr>

                        <tr className="border-b">
                            <td className="p-4 font-medium bg-gray-50">
                                Email
                            </td>
                            <td className="p-4">
                                <input
                                    value={user.email}
                                    onChange={(e) =>
                                        setUser({
                                            ...user,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full border px-4 py-2 rounded-lg"
                                />
                            </td>
                        </tr>

                        <tr>
                            <td className="p-4 font-medium bg-gray-50">
                                Vai trò
                            </td>
                            <td className="p-4 text-gray-600">
                                {user.role || "User"}
                            </td>
                        </tr>
                    </tbody>
                </table>

                {message && (
                    <p className="mt-4 text-center text-sm">{message}</p>
                )}

                <div className="flex gap-4 justify-end mt-6">
                    <button
                        onClick={() => router.push("/account")}
                        className="px-6 py-2 border rounded-lg hover:bg-gray-100"
                    >
                        Quay lại
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                    >
                        {saving ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                </div>
            </div>
        </div>
    );
}

