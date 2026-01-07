"use client";

import Image from "next/image";
import { CameraIcon } from "@heroicons/react/24/solid";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import { useRef } from "react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const router = useRouter();

    const goToDiagnosisPage = () => {
        router.push("/diagnosis"); // 👈 trang chẩn đoán bệnh
    };

    return (
        <section className="w-full bg-gradient-to-b from-green-50 to-white py-16">
            <div className="container mx-auto flex flex-col md:flex-row item-center justify-between px-6 md:px-12">

                {/* Trái */}
                <div className="md:w-1/2 space-y-6">
                    <h1 className="text-3xl md:text-4xl font-bold leading-snug">
                        Chẩn Đoán{" "}
                        <span className="text-green-600">Bệnh Cây Trồng</span> Dễ Dàng
                    </h1>

                    <p className="text-gray-600">
                        Tải lên hình ảnh cây trồng của bạn và nhận chuẩn đoán ngay lập tức.
                    </p>

                    <div className="flex space-x-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition">
                            <CameraIcon className="w-5 h-5" />
                            Chụp Ảnh
                        </button>
                    </div>
                </div>

                {/* Phải */}
                <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
                    <div className="w-full max-w-md p-8 border border-gray-200 rounded-lg shadow-sm bg-white text-center">
                        <div className="flex flex-col items-center space-y-4">
                            <CloudArrowUpIcon className="w-12 h-12 text-green-600" />

                            <h3 className="text-sm text-gray-500">
                                Tải Lên Hình Ảnh Cây Trồng
                            </h3>


                            <button
                                onClick={goToDiagnosisPage}
                                className="px-6 py-3 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition"
                            >
                                Chọn Hình Ảnh
                            </button>

                            <p className="text-xs text-gray-400">
                                Định dạng hỗ trợ: PNG, JPG, JPEG
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
