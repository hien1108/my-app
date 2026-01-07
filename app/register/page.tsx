"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/app/config/env";

export default function RegisterPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [fullName, setFullName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // validate
        if (!email || !fullName || !password || !confirmPassword) {
            setError("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        if (password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự");
            return;
        }

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch(
                `${API_BASE_URL}/api/v1/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json",
                    },
                    body: JSON.stringify({
                        email,
                        password,
                        fullName,
                    }),
                }
            );

            const data = await res.json();
            console.log(data);

            if (!res.ok) {
                setError(
                    data.message ||
                    "Email đã tồn tại, vui lòng sử dụng email khác."
                );
                return;
            }

            setSuccess("Đăng ký thành công! Đang chuyển sang đăng nhập...");
            setTimeout(() => {
                router.push("/login");
            }, 1500);
        } catch (err) {
            setError("Không thể kết nối tới server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-[#eaf7ed]">
            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow">
                <a href="/" className="text-sm text-gray-600 hover:underline">
                    ← Trở về trang chủ
                </a>

                <h2 className="text-2xl font-bold text-center mt-4">
                    Tạo tài khoản
                </h2>

                <p className="text-center text-gray-500 mb-6">
                    Tham gia Agrix để chuẩn đoán và điều trị bệnh cây
                </p>

                <form className="space-y-5" onSubmit={handleRegister}>
                    {/* Email */}
                    <div>
                        <label className="block mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full border rounded-lg px-4 py-2 outline-none"
                            placeholder="Nhập email của bạn"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Full name */}
                    <div>
                        <label className="block mb-1">Tên người dùng</label>
                        <input
                            type="text"
                            className="w-full border rounded-lg px-4 py-2 outline-none"
                            placeholder="Nhập họ và tên của bạn"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-1">Mật khẩu</label>
                        <input
                            type="password"
                            className="w-full border rounded-lg px-4 py-2 outline-none"
                            placeholder="Tạo mật khẩu"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Mật khẩu phải có ít nhất 6 ký tự
                        </p>
                    </div>

                    {/* Confirm password */}
                    <div>
                        <label className="block mb-1">Xác nhận mật khẩu</label>
                        <input
                            type="password"
                            className="w-full border rounded-lg px-4 py-2 outline-none"
                            placeholder="Xác nhận mật khẩu"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-center text-red-500 text-sm">
                            {error}
                        </p>
                    )}

                    {/* Success */}
                    {success && (
                        <p className="text-center text-green-600 text-sm">
                            {success}
                        </p>
                    )}

                    {/* Terms */}
                    <div className="flex items-center gap-2">
                        <input type="checkbox" required />
                        <span className="text-sm text-gray-700">
                            Tôi đồng ý với{" "}
                            <a href="#" className="text-green-600 underline">
                                Điều Khoản
                            </a>{" "}
                            và{" "}
                            <a href="#" className="text-green-600 underline">
                                Chính Sách Bảo Mật
                            </a>
                        </span>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
                    >
                        {loading ? "Đang đăng ký..." : "Tạo tài khoản"}
                    </button>
                </form>

                <p className="text-center text-sm mt-4">
                    Đã có tài khoản?{" "}
                    <Link href="/login" className="text-green-600 underline">
                        Đăng nhập
                    </Link>
                </p>
            </div>
        </div>
    );
}
