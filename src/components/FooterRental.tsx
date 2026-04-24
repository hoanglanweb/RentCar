import React from 'react'
import { Link } from 'react-router-dom'

function FooterRental() {
    return (
        <footer className="bg-[#2B2D42] text-[#EDF2F4] pt-16 pb-8 text-sm font-sans">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* COLUMN 1: BRAND INFO */}
                <div className="space-y-4">
                    {/* Logo đồng bộ với Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg border-2 border-[#D90429] rotate-45 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-[#EDF2F4] rounded-full -rotate-45"></div>
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-white">
                            RENTAL<span className="text-[#D90429]">CAR</span>
                        </span>
                    </div>

                    <p className="font-bold text-[#D90429] uppercase tracking-wider text-xs">
                        CÔNG TY TNHH BONBON MOBILITY VIỆT NAM
                    </p>
                    <p className="text-[#8D99AE] leading-relaxed">
                        Mã số thuế: 0318208708<br />Cấp ngày: 11/12/2023
                    </p>

                    <div className="space-y-4 mt-6">
                        <div>
                            <strong className="text-white block mb-1">Văn phòng Hồ Chí Minh</strong>
                            <span className="text-[#8D99AE]">- 69 Đường B4, Phường An Khánh, TP.HCM</span>
                        </div>
                        <div>
                            <strong className="text-white block mb-1">Văn phòng Đà Nẵng</strong>
                            <span className="text-[#8D99AE]">- Tòa nhà dầu khí, 30-4</span>
                        </div>
                        <div>
                            <strong className="text-white block mb-1">Văn phòng Hà Nội</strong>
                            <span className="text-[#8D99AE]">- Tầng 10, Tòa CEO, Phạm Hùng</span>
                        </div>
                    </div>
                </div>

                {/* COLUMN 2: POLICIES */}
                <div>
                    <h3 className="text-[#D90429] font-bold uppercase tracking-widest mb-6 border-b border-[#8D99AE]/20 pb-2 inline-block">
                        Chính sách
                    </h3>
                    <ul className="space-y-3">
                        {["Điều kiện giao dịch chung", "Chính sách bảo mật", "Điều khoản sử dụng", "Chính sách giao nhận xe", "Phương thức thanh toán", "Tuyển dụng"].map((item) => (
                            <li key={item}>
                                <Link to="#" className="text-[#8D99AE] hover:text-[#EF233C] transition-colors duration-300 flex items-center gap-2 group">
                                    <span className="h-px w-0 bg-[#EF233C] group-hover:w-3 transition-all"></span>
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* COLUMN 3: LOCATIONS */}
                <div>
                    <h3 className="text-[#D90429] font-bold uppercase tracking-widest mb-6 border-b border-[#8D99AE]/20 pb-2 inline-block">
                        Địa điểm
                    </h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-[#8D99AE]">
                        {["Hồ Chí Minh", "Bình Dương", "Hà Nội", "Đà Lạt", "Đồng Nai", "Cần Thơ", "Đà Nẵng", "Khánh Hòa"].map((city) => (
                            <Link key={city} to="#" className="hover:text-white transition-colors">
                                {city}
                            </Link>
                        ))}
                    </div>

                    <div className="mt-10">
                        <p className="text-white font-bold mb-4 uppercase tracking-wider">Mạng xã hội</p>
                        <div className="flex gap-4">
                            {/* Placeholder cho icons */}
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-[#8D99AE]/10 border border-[#8D99AE]/30 flex items-center justify-center hover:bg-[#D90429] hover:border-[#D90429] transition-all cursor-pointer group">
                                    <span className="text-xs group-hover:scale-110">🌐</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* COLUMN 4: APP & SUPPORT */}
                <div className="bg-[#8D99AE]/5 p-6 rounded-2xl border border-[#8D99AE]/10">
                    <h3 className="text-white font-bold mb-4">Trải nghiệm ứng dụng</h3>
                    <div className="flex items-center gap-4 bg-[#2B2D42] p-3 rounded-xl border border-[#8D99AE]/20">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#EF233C] to-[#D90429] rounded-lg shadow-lg flex items-center justify-center">
                            <span className="text-white text-xs font-bold font-mono">RC</span>
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-white uppercase">App Thuê Xe</p>
                            <p className="text-[10px] text-[#8D99AE]">Tiện lợi - Nhanh chóng</p>
                        </div>
                        <button className="bg-[#D90429] hover:bg-[#EF233C] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors">
                            Tải ngay
                        </button>
                    </div>

                    <h3 className="text-white font-bold mt-10 mb-4 uppercase tracking-wider">Hỗ trợ 24/7</h3>
                    <p className="text-[#8D99AE] mb-4 italic text-xs leading-relaxed">Chúng tôi luôn sẵn sàng hỗ trợ bạn trên mọi hành trình.</p>
                    <a href="tel:19005335" className="text-2xl font-black text-[#D90429] hover:text-[#EF233C] transition-colors flex items-center gap-2">
                        <span className="text-lg">📞</span> 1900 5335
                    </a>
                    <p className="mt-4 text-[#8D99AE]">
                        Email: <span className="text-white font-medium">cskh@rentalcar.vn</span>
                    </p>
                </div>
            </div>

            {/* BOTTOM BAR */}
            <div className="max-w-7xl mx-auto px-6 mt-16 pt-6 border-t border-[#8D99AE]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[#8D99AE] text-xs">
                <p>© 2026 RentalCar. All rights reserved.</p>
                <div className="flex gap-6">
                    <img src="/images/bo-cong-thuong.png" alt="Bộ Công Thương" className="h-10 opacity-80 hover:opacity-100 transition-opacity invert brightness-0" />
                </div>
            </div>
        </footer>
    )
}

export default FooterRental