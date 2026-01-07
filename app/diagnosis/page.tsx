"use client";

import { useState } from "react";
import Image from "next/image";

export default function DiagnosisPage() {
    const [message, setMessage] = useState("");
    const [image, setImage] = useState<File | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleSend = () => {
        if (!message && !image) return;
        console.log("Message:", message);
        console.log("Image:", image);
        setMessage("");
        setImage(null);
    };

    return (
        <div className="min-h-screen bg-green-50 flex flex-col">
            {/* HEADER */}
            <header className="flex items-center gap-3 px-6 py-4 border-b border-gray-300">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Image src="/logo.jpg" alt="Logo" width={40} height={40} />
                </div>
                <h1 className="text-xl font-semibold">
                    Chẩn Đoán{" "}
                    <span className="text-green-600">Bệnh Cây Trồng</span> Dễ Dàng
                </h1>
            </header>

            {/* CHAT AREA */}
            <main className="flex-1 px-6 py-6">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-gray-100 rounded-xl p-4 flex gap-3">
                        <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                            🤖
                        </div>
                        <p className="text-gray-700">
                            Xin chào! Tôi là trợ lý chẩn đoán bệnh cây trồng.
                            Hãy tải lên hình ảnh lá cây hoặc cây trồng của bạn
                            để tôi có thể giúp bạn xác định bệnh và đưa ra hướng
                            dẫn điều trị.
                        </p>
                    </div>
                </div>
            </main>

            {/* INPUT AREA */}
            <footer className="border-t px-6 py-4 border-gray-300">
                <div className="max-w-3xl mx-auto flex items-center gap-3 border rounded-full px-4 py-2">
                    {/* Upload */}
                    <label className="cursor-pointer text-gray-500 text-3xl font-semibold">
                        +
                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleImageChange}
                        />
                    </label>

                    {/* Input */}
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Nhập tin nhắn hoặc tải lên hình ảnh cây trồng..."
                        className="flex-1 outline-none text-gray-700"
                    />

                    {/* Send */}
                    <button
                        onClick={handleSend}
                        className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center"
                    >
                        ➤
                    </button>
                </div>

                <p className="text-xs text-center text-gray-400 mt-2">
                    AI có thể mắc lỗi. Vui lòng kiểm tra kỹ thông tin chẩn đoán.
                </p>
            </footer>
        </div>
    );
}
