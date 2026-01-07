"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

type AuthContextType = {
    isLogin: boolean;
    login: (accessToken: string, refreshToken?: string) => void;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isLogin, setIsLogin] = useState(false);

    // 🔁 check login khi load trang
    useEffect(() => {
        const token = Cookies.get("auth-access-token");
        setIsLogin(!!token);
    }, []);

    // ✅ login giống admin
    const login = (accessToken: string, refreshToken?: string) => {
        Cookies.set("auth-access-token", accessToken);
        if (refreshToken) {
            Cookies.set("auth-refresh-token", refreshToken);
        }
        setIsLogin(true);
    };

    // ✅ logout giống admin
    const logout = async () => {
        try {
            await fetch("http://160.30.113.74:3000/api/v1/auth/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch (err) {
            console.warn("Logout API error", err);
        } finally {
            Cookies.remove("auth-access-token");
            Cookies.remove("auth-refresh-token");
            setIsLogin(false);
        }
    };

    return (
        <AuthContext.Provider value={{ isLogin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}
