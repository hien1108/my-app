"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { useEffect, useState } from "react";

export default function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const { isLogin, logout } = useAuth();

    // ✅ FIX HYDRATION
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = async () => {
        await logout();
        router.push("/login");
    };

    // ⛔ Chưa mount thì không render gì
    if (!mounted) return null;

    return (
        <header className="bg-white shadow sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between p-4">
                <Link href="/">
                    <Image src="/logo.jpg" alt="Logo" width={40} height={40} />
                </Link>

                <nav className="flex gap-6 items-center">
                    <Link href="/" className={pathname === "/" ? "font-bold text-green-600" : ""}>Trang Chủ</Link>
                    <Link href="/blog" className={pathname === "/blog" ? "font-bold text-green-600" : ""}>Bài Viết</Link>
                    <Link href="/plants" className={pathname === "/plants" ? "font-bold text-green-600" : ""}>Cây Trồng</Link>
                    <Link href="/about" className={pathname === "/about" ? "font-bold text-green-600" : ""}>Giới Thiệu</Link>

                    {!isLogin ? (
                        <>
                            <Link href="/login">Đăng Nhập</Link>
                            <Link href="/register">Đăng Ký</Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/account"
                                className={pathname === "/account" ? "font-bold text-green-600" : ""}
                            >
                                Tài Khoản
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-red-500"
                            >
                                Đăng Xuất
                            </button>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
