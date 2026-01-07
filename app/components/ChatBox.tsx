"use client";

import { useState } from "react";
import { ChatBubbleOvalLeftEllipsisIcon, XMarkIcon, PaperAirplaneIcon } from "@heroicons/react/24/solid";

export default function ChatCircle() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Xin chào! Tôi có thể giúp gì cho bạn?" },
    ]);
    const [input, setInput] = useState("");

    const toggleChat = () => setIsOpen(!isOpen);

    const handleSend = () => {
        if (!input.trim()) return;

        const newMsg = { sender: "user", text: input };
        setMessages([...messages, newMsg]);

        // Bot trả lời giả lập
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Tôi đã nhận được tin nhắn của bạn!" },
            ]);
        }, 700);

        setInput("");
    };

    return (
        <>
            {/* Ô chat */}
            {isOpen && (
                <div className="fixed bottom-20 right-5 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
                    {/* header */}
                    <div className="bg-green-600 text-white px-4 py-2 flex justify-between items-center">
                        <span className="font-semibold">Trợ lý hỗ trợ</span>
                        <button onClick={toggleChat}>
                            <XMarkIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* messages */}
                    <div className="h-80 p-3 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`px-3 py-2 rounded-lg text-sm max-w-[70%] ${msg.sender === "user"
                                        ? "bg-green-600 text-white"
                                        : "bg-gray-200 text-gray-800"
                                        }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* input */}
                    <div className="flex border-t border-gray-300">
                        <input
                            type="text"
                            placeholder="Nhập tin nhắn..."
                            className="flex-1 px-3 py-2 outline-none"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            className="bg-green-600 text-white px-4 hover:bg-green-700"
                        >
                            <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* Nút tròn */}
            <button
                onClick={toggleChat}
                className="fixed bottom-5 right-5 bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-green-700 transition"
            >
                <ChatBubbleOvalLeftEllipsisIcon className="w-8 h-8" />
            </button>
        </>
    );
}
