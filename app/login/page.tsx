"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { API_BASE_URL } from "@/app/config/env";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(
                `${API_BASE_URL}/api/v1/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                    credentials: "include",
                }
            );

            const data = await res.json();
            console.log(data);

            if (!res.ok) {
                setError(data.message || "Sai email hoặc mật khẩu");
                return;
            }

            // ✅ lưu token FE
            login(data.data.access_token, data.data.refresh_token);

            router.push("/");
        } catch (err) {
            setError("Không kết nối tới server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#eaf7ed] flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8">
                <a
                    href="/"
                    className="text-sm text-gray-600 hover:underline flex items-center mb-4"
                >
                    ← Trở về trang chủ
                </a>

                <h1 className="text-2xl font-bold text-center">
                    Chào mừng trở lại
                </h1>

                <p className="text-center text-gray-600 mt-1 mb-6">
                    Đăng nhập vào tài khoản Agrix của bạn
                </p>

                <form className="space-y-4" onSubmit={handleLogin}>
                    <div>
                        <label className="block text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Nhập email của bạn"
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 mb-1">
                            Mật khẩu
                        </label>
                        <div className="flex justify-between mb-1">
                            <span></span>
                            <a
                                href="#"
                                className="text-sm text-green-600 hover:underline"
                            >
                                Quên mật khẩu?
                            </a>
                        </div>
                        <input
                            type="password"
                            placeholder="Nhập mật khẩu của bạn"
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-center text-red-500">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-green-600 text-white rounded-lg text-lg font-medium hover:bg-green-700 transition disabled:opacity-70"
                    >
                        {loading ? "Đang đăng nhập..." : "Đăng Nhập"}
                    </button>
                </form>

                <p className="text-center text-gray-700 mt-4">
                    Chưa có tài khoản?{" "}
                    <a
                        href="/register"
                        className="text-green-600 hover:underline"
                    >
                        Đăng ký
                    </a>
                </p>
            </div>
        </div>
    );
}


