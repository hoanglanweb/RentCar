import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full text-center">
                {/* Minh họa số 404 lớn với hiệu ứng đổ bóng */}
                <div className="relative mb-8">
                    <h1 className="text-[150px] font-black text-[#2B2D42] leading-none opacity-5">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl animate-bounce">🚗</span>
                    </div>
                </div>

                {/* Nội dung thông báo */}
                <h2 className="text-3xl font-black text-[#2B2D42] mb-4 uppercase tracking-tight">
                    Chệch bánh rồi!
                </h2>
                <p className="text-[#8D99AE] mb-10 leading-relaxed">
                    Có vẻ như con đường bạn đang đi không dẫn đến đâu cả.
                    Trang này không tồn tại hoặc đã được di dời.
                </p>

                {/* Nhóm nút hành động */}
                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => navigate("/")}
                        className="w-full bg-[#D90429] text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-[0_10px_20px_rgba(217,4,41,0.2)] hover:bg-[#b30322] active:scale-95 transition-all"
                    >
                        Về trang chủ RentCar
                    </button>
                </div>

                {/* Footer trang trí */}
                <div className="mt-16 pt-8 border-t border-gray-100">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        RentCar — Trải nghiệm lái xe hoàn hảo
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotFound;