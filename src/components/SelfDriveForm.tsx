import React from 'react'
import ButtonRental from '../components/ButtonRental'
function SelfDriveForm() {
    return (
        <div className="max-w-6xl mx-auto -mt-12 relative z-10 p-2 bg-white rounded-2xl shadow-[0_20px_50px_rgba(43,45,66,0.15)] border border-[#8D99AE]/10 flex items-center justify-between gap-2">
            <div className="flex flex-1 items-center divide-x divide-[#8D99AE]/20">

                {/* Địa điểm */}
                <div className="px-6 py-3 flex-1 group cursor-pointer hover:bg-[#EDF2F4]/50 transition-all rounded-l-xl">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#D90429] text-sm">📍</span>
                        <p className="text-[11px] uppercase tracking-wider font-bold text-[#8D99AE]">Địa điểm nhận xe</p>
                    </div>
                    <input
                        className="w-full text-sm font-bold text-[#2B2D42] bg-transparent outline-none placeholder:text-[#2B2D42]/40"
                        placeholder="Bạn muốn đi đâu?"
                    />
                </div>

                {/* Ngày nhận */}
                <div className="px-6 py-3 group cursor-pointer hover:bg-[#EDF2F4]/50 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#D90429] text-sm">📅</span>
                        <p className="text-[11px] uppercase tracking-wider font-bold text-[#8D99AE]">Ngày nhận xe</p>
                    </div>
                    <input type="date" className="text-sm font-bold text-[#2B2D42] bg-transparent outline-none cursor-pointer" />
                </div>

                {/* Giờ nhận */}
                <div className="px-6 py-3 group cursor-pointer hover:bg-[#EDF2F4]/50 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#D90429] text-sm">🕒</span>
                        <p className="text-[11px] uppercase tracking-wider font-bold text-[#8D99AE]">Giờ nhận</p>
                    </div>
                    <input type="time" className="text-sm font-bold text-[#2B2D42] bg-transparent outline-none cursor-pointer" />
                </div>

                {/* Ngày trả */}
                <div className="px-6 py-3 group cursor-pointer hover:bg-[#EDF2F4]/50 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#D90429] text-sm">📅</span>
                        <p className="text-[11px] uppercase tracking-wider font-bold text-[#8D99AE]">Ngày trả xe</p>
                    </div>
                    <input type="date" className="text-sm font-bold text-[#2B2D42] bg-transparent outline-none cursor-pointer" />
                </div>

                {/* Giờ trả */}
                <div className="px-6 py-3 group cursor-pointer hover:bg-[#EDF2F4]/50 transition-all">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#D90429] text-sm">🕒</span>
                        <p className="text-[11px] uppercase tracking-wider font-bold text-[#8D99AE]">Giờ trả</p>
                    </div>
                    <input type="time" className="text-sm font-bold text-[#2B2D42] bg-transparent outline-none cursor-pointer" />
                </div>
            </div>

            {/* Nút tìm kiếm - Giả sử đây là ButtonRental của bạn */}
            <div className="pr-4">
                <button className="bg-[#D90429] hover:bg-[#EF233C] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all shadow-lg shadow-red-500/30 active:scale-95">
                    Tìm xe ngay
                </button>
            </div>
        </div>
    )
}

export default SelfDriveForm