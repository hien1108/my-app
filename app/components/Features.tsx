"use client";
import { CameraIcon, MagnifyingGlassIcon, BookOpenIcon, ExclamationTriangleIcon, ClockIcon, CloudIcon } from "@heroicons/react/24/outline";

export default function FeaturesSection() {
    return (
        <section className="bg-green-50 py-12 px-16 md:px-16">

            {/* Title */}
            <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Tính Năng Của Chúng Tôi
                </h2>
                <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
                    Khám phá cách công cụ chuẩn đoán bệnh cây của chúng tôi có thể giúp bạn duy trì
                    mùa màng và khu vườn khỏe mạnh.
                </p>
            </div>

            {/* Các tính năng */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                            <CameraIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Chẩn Đoán Tức Thì</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Chụp ảnh cây trồng của bạn và nhận ngay kết quả chẩn đoán bệnh cùng khuyến nghị điều trị.
                    </p>
                </div>

                <a href="/plants">
                    <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                                <MagnifyingGlassIcon className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800">Thư Viện Cây Trồng</h3>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Truy cập cơ sở dữ liệu toàn diện về bệnh cây, sâu bệnh và thiếu hụt dinh dưỡng.
                        </p>
                    </div>
                </a>

                <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                            <BookOpenIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Hướng Dẫn Điều Trị</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Nhận kế hoạch điều trị chi tiết cho từng bệnh được chẩn đoán.
                    </p>
                </div>

                <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                            <ExclamationTriangleIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Hệ Thống Cảnh Báo Sớm</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Nhận thông báo về nguy cơ bùng phát dịch bệnh dựa trên điều kiện thời tiết.
                    </p>
                </div>

                <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                            <ClockIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Theo Dõi Tăng Trưởng</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Giám sát sức khỏe cây trồng theo thời gian và theo dõi hiệu quả của các biện pháp điều trị.
                    </p>
                </div>

                <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                            <CloudIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Tích Hợp Thời Tiết</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Nhận dự báo thời tiết địa phương và các khuyến nghị dựa trên điều kiện khí hậu.
                    </p>
                </div>
            </div>

            {/* Call to action */}
            <div className="mt-12 bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row items-center justify-between">
                <div className="text-gray-700 font-medium text-center md:text-left mb-4 md:mb-0">
                    <h4 className="text-xl font-bold text-gray-800">
                        Sẵn sàng chẩn đoán cây trồng của bạn?
                    </h4>
                    <p>
                        Bắt đầu ngay với công cụ chuẩn đoán bệnh cây dễ sử dụng của chúng tôi.
                    </p>
                </div>

                <button className="px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition">
                    Thử Ngay
                </button>
            </div>

        </section>
    )
}