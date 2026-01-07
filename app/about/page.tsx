import React from "react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#eaf7ed] text-gray-900">
            <div className="max-w-5xl mx-auto px-6 py-12">
                {/* Header */}
                <header className="mb-10 text-center">
                    <h1 className="text-3xl sm:text-4xl font-2xl tracking-tight mb-3">
                        Hệ thống hỗ trợ chuẩn đoán bệnh cây trồng qua hình ảnh
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                        Dùng công nghệ AI/Deep Learning để nhận diện bệnh trên lá, đưa ra mức
                        độ nghiêm trọng, nguyên nhân và biện pháp phòng trừ.
                    </p>
                </header>

                {/* Grid */}
                <section className="grid gap-8 sm:grid-cols-2">
                    {/* Giới thiệu */}
                    <article className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-3">Giới thiệu</h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            Website hỗ trợ chẩn đoán bệnh cây qua hình ảnh được xây dựng nhằm
                            giúp người nông dân, kỹ thuật viên và người yêu nông nghiệp nhận
                            biết nhanh các bệnh phổ biến trên cây trồng thông qua AI.
                        </p>

                        <p className="font-medium mb-2">Kết quả hiển thị:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li>Tên bệnh</li>
                            <li>Mức độ nghiêm trọng</li>
                            <li>Nguyên nhân</li>
                            <li>Biện pháp phòng trừ</li>
                        </ul>
                    </article>

                    {/* Công nghệ sử dụng */}
                    <article className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold mb-3">Công nghệ sử dụng</h2>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-start">
                                <span className="mr-3 mt-0.5">•</span>
                                <span>Machine Learning / Deep Learning để huấn luyện mô hình.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 mt-0.5">•</span>
                                <span>Computer Vision để phân tích hình ảnh lá và triệu chứng.</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 mt-0.5">•</span>
                                <span>Giao diện web thuận tiện cho người dùng (responsive).</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-3 mt-0.5">•</span>
                                <span>Cơ sở dữ liệu hình ảnh bệnh đã gán nhãn để đối chiếu.</span>
                            </li>
                        </ul>
                    </article>
                </section>

                {/* Mục tiêu */}
                <section className="mt-8">
                    <h2 className="text-2xl font-semibold mb-4">Mục tiêu dự án</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="bg-white rounded-xl p-4 shadow-sm">
                            <ul className="list-disc list-inside text-gray-700 space-y-2">
                                <li>Hỗ trợ bà con nông dân phát hiện bệnh nhanh chóng.</li>
                                <li>Giảm chi phí do hạn chế lạm dụng thuốc BVTV.</li>
                                <li>Nâng cao hiệu quả canh tác và bảo vệ môi trường.</li>
                                <li>Xây dựng hệ thống thông minh, dễ sử dụng, miễn phí.</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow-sm">
                            <p className="text-gray-700">
                                Hệ thống hướng tới việc tích hợp liên tục dữ liệu mới (learning
                                loop), cho phép cải thiện độ chính xác mô hình khi có thêm ảnh
                                thực tế và phản hồi từ người dùng.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Cách hệ thống hoạt động */}
                <section className="mt-8">
                    <h2 className="text-2xl font-semibold mb-4">Cách hệ thống hoạt động</h2>
                    <ol className="bg-white rounded-xl p-6 shadow-sm list-decimal list-inside space-y-3 text-gray-700">
                        <li>Người dùng tải ảnh lá cây bị bệnh lên.</li>
                        <li>AI phân tích ảnh, trích xuất đặc trưng.</li>
                        <li>So sánh với dữ liệu bệnh trong hệ thống.</li>
                        <li>Trả về kết quả dự đoán và hướng xử lý (nguyên nhân, phun thuốc, biện pháp).</li>
                    </ol>
                </section>
            </div>
        </div>
    );
}
