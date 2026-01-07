import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white p-4 mt-8">
            <section className="w-full min-h-screen bg-gray-800 flex flex-col items-center py-10">
                {/* tieu de */}
                <h2 className="text-2xl font-bold text-white mb-2">
                    Liên Hệ Với Chúng Tôi
                </h2>
                <p className="text-white mb-8 text-center max-w-2xl">
                    Bạn có thắc mắc về công cụ chuẩn đoán bệnh cây của chúng tôi? Hãy liên hệ với đội ngũ của chúng tôi.
                </p>

                {/* khoi form */}
                <div className="w-[90%] md:w-3/4 lg:w-2/3 grid md:grid-cols-2 gap-2 bg-white rounded-lg border border-gray-200 shadow-md overflow-hidden">
                    {/* left */}
                    <div className="bg-green-500 text-white p-8 flex flex-col justify-center">
                        <h3 className="text-xl font-semibold mb-4">Liên Lạc</h3>
                        <p className="mb-4">
                            Chúng tôi rất mong được nghe từ bạn. Hãy điền vào
                            biểu mẫu và đội ngũ của chúng tôi sẽ liên hệ lại trong
                            thời gian sớm nhất.
                        </p>
                        <p className="mb-2">
                            <strong>Email:</strong> <br />
                            <a href="hotro@Agrix.com" className="underline">hotro@Agrix.com</a>
                        </p>
                        <p className="mb-2">
                            <strong>Điện Thoại:</strong> <br /> +84 0123456789
                        </p>
                        <p className="mb-2">
                            <strong>Địa chỉ:</strong> <br />
                            123 Đường Cây Xanh, Quận 1, TP Hồ Chí Minh
                        </p>
                    </div>

                    {/* phải */}
                    <form className="p-8 flex flex-col gap-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Họ Tên"
                                className="text-gray-500 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="text-gray-500 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div>
                            <select className="text-gray-500 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                                defaultValue=""
                            >
                                <option value="" disabled>Chủ Đề</option>
                                <option value="support">Hỗ trợ kỹ thuật</option>
                                <option value="feedback">Phản hồi</option>
                                <option value="other">Khác</option>
                            </select>
                        </div>

                        <textarea
                            placeholder="Tin Nhắn"
                            rows={4}
                            className="text-gray-500 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus-ring-green-500"
                        ></textarea>

                        <button
                            type="submit"
                            className="bg-green-600 text-white font-semiblod py-2 rounded-md hover:bg-green-700 transition-colors"
                        >
                            Gửi Tin Nhắn
                        </button>
                    </form>
                </div>
                <div>
                </div>
            </section>
            <div className="container mx-auto text-center">
                <p>&copy; {new Date().getFullYear()} Agirx</p>
            </div>
        </footer>
    );
};

export default Footer;
