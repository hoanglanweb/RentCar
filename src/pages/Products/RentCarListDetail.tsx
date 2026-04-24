// import React from 'react'
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import rawCars from "../../services/data/cars.json"
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

function RentCarListDetail() {
    //!: Policy & Rules 
    const Policy = [
        " Sử dụng xe đúng mục đích.",
        "Không hút thuốc trong xe",
        "Không sử dụng xe trái phép",
        "Giới hạn 400km / 24h",
        "Phí quá km: 3.000đ/km",
        "Không chở hoa quả, thực phẩm nặng mùi trong xe.",
        "Khi trả xe, nếu xe bẩn hoặc có mùi trong xe, khách hàng vui lòng vệ sinh xe sạch sẽ hoặc gửi phụ thu phí vệ sinh xe.",
        " Xe được giới hạn di chuyển ở mức 400km cho 24h, và lần lượt là 250km, 300km, 350 km cho gói 4h, 8h, 12h.",
        " Không chở hàng quốc cấm dễ cháy nổ."
    ];

    const [activeImg, setActiveImg] = useState(0);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [time, setTime] = useState("");
    const [deliveryType, setDeliveryType] = useState("pickup");
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [isEditingAddress, setIsEditingAddress] = useState(true);
    const [showloginModel, setShowLoginModal] = useState(false);


    const handleBooking = () => {
        const user = JSON.parse(localStorage.getItem("user") || "null");

        if (!user) {
            setShowLoginModal(true);
            return;
        }

        navigate("/cart", {
            state: {
                car,
                startDate,
                endDate,
                totalPrice,
                totalDays: calculateDays(),
                deliveryType,
                deliveryAddress
            }
        });
    };
    //!: Calculate number of days between start and end date
    const calculateDays = () => {
        if (!startDate || !endDate) return 0;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const MS_PER_DAY = 1000 * 60 * 60 * 24;
        return Math.ceil((end.getTime() - start.getTime()) / MS_PER_DAY);
    };

    //!: Total price calculation based on days and price per day
    const totalPrice = calculateDays() * 590000;

    //!: Check if delivery option is available based on selected time
    const isDeliveryAvailable = () => {
        if (!time) return false;

        const [hour, minute] = time.split(":").map(Number);

        return (
            hour > 7 && hour < 22 ||
            (hour === 7 && minute >= 0) ||
            (hour === 22 && minute === 0)
        );
    };
    //!: Get car details based on ID from URL
    const { id } = useParams();
    const cars = rawCars as any[];
    const car = cars.find((c) => c.id === parseInt(id!));

    //!: Back to list function
    const backTolist = () => {
        navigate("/rentcar");
    }
    //!: Scroll to top when pathname changes
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }, [pathname])
    return (
        <>
            <div className="bg-[#F8F9FA] min-h-screen pb-20">
                {/* //?:Navigation Top */}
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <button
                        className='flex items-center gap-2 text-[#2B2D42] font-black uppercase text-xs hover:text-[#D90429] transition-colors group'
                        onClick={() => backTolist()}
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Quay lại danh sách
                    </button>
                </div>

                <div className="max-w-[1500px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/*//?: LEFT COLUMN: CONTENT */}
                    <div className="lg:col-span-2 space-y-8">

                        {/*//?: IMAGE GALLERY - Modern Glassmorphism Style */}
                        <div className="bg-white rounded-[2rem] p-3 shadow-sm border border-gray-100 overflow-hidden">
                            <div className="relative group">
                                <img
                                    src={car?.images[activeImg]}
                                    alt="Car Main"
                                    className="w-full h-[300px] md:h-[450px] object-cover rounded-2xl"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm text-[10px] font-black uppercase tracking-widest text-[#D90429]">
                                    Full HD 4K Photos
                                </div>
                            </div>

                            <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-hide">
                                {car?.images.map((img, i) => (
                                    <img
                                        key={i}
                                        src={img}
                                        alt={`Thumbnail ${i}`}
                                        onClick={() => setActiveImg(i)}
                                        className={`w-24 h-16 md:w-32 md:h-20 object-cover cursor-pointer rounded-xl transition-all duration-300 border-2 ${activeImg === i ? "border-[#D90429] scale-95" : "border-transparent opacity-60 hover:opacity-100"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/*//?: MAIN INFO & SPECS */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-black text-[#2B2D42] uppercase tracking-tighter italic">
                                    {car?.name}
                                </h1>
                                <p className="flex items-center gap-2 text-[#8D99AE] font-medium mt-1">
                                    <span>📍</span> {car?.location?.district}, {car?.location?.city}
                                </p>
                                <div className="w-20 h-1.5 bg-[#D90429] mt-4 rounded-full"></div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-gray-100">
                                {[
                                    { label: 'Số ghế', val: car?.specs?.seats, icon: '💺' },
                                    { label: 'Hộp số', val: car?.specs?.transmission === "automatic" ? "Tự động" : "Số sàn", icon: '⚙️' },
                                    { label: 'Nhiên liệu', val: car?.specs?.fuel, icon: '⛽' },
                                    { label: 'Tiêu hao', val: car?.specs?.fuelConsumption || "N/A", icon: '📉' }
                                ].map((spec, i) => (
                                    <div key={i} className="text-center p-3 bg-[#F8F9FA] rounded-2xl">
                                        <span className="text-xl block mb-1">{spec.icon}</span>
                                        <p className="text-[10px] font-black uppercase text-[#8D99AE]">{spec.label}</p>
                                        <p className="text-sm font-bold text-[#2B2D42]">{spec.val}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3">
                                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#D90429]">Mô tả chi tiết</h2>
                                <div className="w-20 h-1.5 bg-[#D90429] mt-4 rounded-full"></div>
                                <p className="text-[#2B2D42]/80 leading-relaxed font-medium">
                                    {car?.description}
                                </p>
                            </div>
                        </div>

                        {/*//?: FEATURES - Visual Grid */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#D90429] mb-6">Tiện ích đi kèm</h2>
                            <div className="w-20 h-1.5 bg-[#D90429] mt-4 rounded-full"></div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
                                {car?.features?.map((f, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 bg-[#EDF2F4] rounded-xl group hover:bg-[#2B2D42] transition-colors">
                                        <span className="text-green-500 group-hover:scale-125 transition-transform">✓</span>
                                        <span className="text-xs font-black text-[#2B2D42] group-hover:text-white">{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/*//?: POLICY */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 border-l-8 border-l-[#D90429]">
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#2B2D42] mb-4">Điều khoản & Giới hạn</h2>
                            <ul className="grid md:grid-cols-2 gap-y-3 gap-x-8">
                                {Policy.map((p, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm font-medium text-[#8D99AE]">
                                        <span className="w-1.5 h-1.5 bg-[#D90429] rounded-full"></span> {p}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* //?:RIGHT COLUMN: STICKY BOOKING CARD */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-gray-100 sticky top-8">
                            {/*//?: BOOKING PRICING */}
                            <div className="mb-6">
                                <p className="text-[#8D99AE] text-[10px] font-black uppercase">Giá thuê ưu đãi</p>
                                <div className="flex items-end gap-1">
                                    <span className="text-3xl font-black text-[#D90429]">{car?.pricePerDay?.toLocaleString()}đ</span>
                                    <span className="text-[#8D99AE] font-bold mb-1">/ ngày</span>
                                </div>
                            </div>
                            {/*//?: BOOKING DATES */}
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-[#2B2D42] ml-1">Nhận & Trả xe</label>
                                    <div className="grid grid-cols-1 gap-2">
                                        <input
                                            type="date"
                                            className="w-full bg-[#EDF2F4] border-none rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] outline-none"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                        <input
                                            type="date"
                                            className="w-full bg-[#EDF2F4] border-none rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] outline-none"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between items-center py-2 border-t border-solid border-gray-200">
                                    <span className="text-sm font-bold text-[#8D99AE]">Số ngày:</span>
                                    <span className="text-sm font-black text-[#2B2D42]">{calculateDays()} ngày</span>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-[#2B2D42] ml-1">
                                        Giờ nhận xe
                                    </label>

                                    <input
                                        type="time"
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        className="w-full bg-[#EDF2F4] border-none rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] outline-none"
                                    />
                                </div>

                                <div className="flex justify-between items-center pb-6">
                                    <span className="text-sm font-bold text-[#8D99AE]">Tổng cộng:</span>
                                    <span className="text-xl font-black text-[#D90429]">{totalPrice.toLocaleString()} VND</span>
                                </div>

                                <button onClick={handleBooking} className="w-full bg-[#2B2D42] hover:bg-[#D90429] text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 shadow-xl active:scale-95">
                                    Đặt xe ngay
                                </button>
                            </div>
                            {/*//?: Delivery Option Integrated */}
                            <div className="mt-8 pt-6 border-t border-gray-100">
                                <div className="flex items-center gap-2 mb-4">
                                    {/* Một thanh dọc nhỏ để tạo điểm nhấn thị giác */}
                                    <div className="w-1 h-3 bg-[#D90429] rounded-full"></div>

                                    <h3 className="text-[11px] font-black uppercase text-[#2B2D42] tracking-[0.1em]">
                                        Hình thức nhận xe
                                    </h3>
                                    {/* Đường line mảnh kéo dài để lấp đầy không gian trống (tùy chọn) */}
                                    <div className="flex-1 h-[1px] bg-gray-100"></div>
                                </div>
                                <div className="space-y-3">

                                    <label
                                        className={`relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2
                                             ${deliveryType === "pickup"
                                                ? "bg-[#D90429]/5 border-[#D90429] shadow-sm"
                                                : "bg-white border-gray-100 hover:border-gray-200"
                                            }`}
                                    >
                                        {/* Hidden Radio Input */}
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={deliveryType === "pickup"}
                                            onChange={() => setDeliveryType("pickup")}
                                        />

                                        {/* Custom Radio Icon */}
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                                            ${deliveryType === "pickup" ? "border-[#D90429]" : "border-gray-300"}`}
                                        >
                                            {deliveryType === "pickup" && (
                                                <div className="w-3 h-3 bg-[#D90429] rounded-full animate-in zoom-in duration-200"></div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <p className="font-black text-[#2B2D42] text-sm uppercase tracking-tight">Tự đến lấy xe</p>

                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-sm font-black text-[#D90429]">
                                                    📍 {car?.location.district}
                                                </span>
                                                <span className="text-[10px] bg-[#06B48B]/10 text-[#06B48B] px-2 py-0.5 rounded-md font-bold">
                                                    Mở cửa 24/7
                                                </span>
                                            </div>

                                            <p className="text-[11px] text-[#8D99AE] mt-2 leading-relaxed">
                                                Địa chỉ chi tiết sẽ được hiển thị ngay sau khi đặt xe thành công để bảo mật quyền riêng tư của chủ xe.
                                            </p>
                                        </div>
                                    </label>

                                    <label
                                        className={`relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2
                                            ${!isDeliveryAvailable()
                                                ? "opacity-50 grayscale cursor-not-allowed border-gray-100"
                                                : deliveryType === "delivery"
                                                    ? "bg-[#D90429]/5 border-[#D90429] shadow-sm"
                                                    : "bg-white border-gray-100 hover:border-gray-200"
                                            }`}
                                    >
                                        {/* Input được ẩn đi nhưng vẫn giữ tính năng của Radio */}
                                        <input
                                            type="radio"
                                            className="hidden"
                                            disabled={!isDeliveryAvailable()}
                                            checked={deliveryType === "delivery"}
                                            onChange={() => setDeliveryType("delivery")}
                                        />

                                        {/* Custom Radio Icon (Nút tích tùy chỉnh) */}
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                                        ${deliveryType === "delivery" ? "border-[#D90429]" : "border-gray-300"}`}
                                        >
                                            {deliveryType === "delivery" && <div className="w-3 h-3 bg-[#D90429] rounded-full animate-in zoom-in duration-200"></div>}
                                        </div>

                                        {/* Nội dung */}
                                        <div className="flex-1">
                                            <p className="font-black text-[#2B2D42] text-sm">Giao & nhận xe tận nơi</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-md font-bold text-[#8D99AE]">
                                                    🕒 07:00 - 22:00
                                                </span>
                                                {!isDeliveryAvailable() && (
                                                    <span className="text-[10px] font-black text-[#D90429] uppercase">Không khả dụng</span>
                                                )}
                                            </div>
                                        </div>
                                    </label>

                                    {/* //?: Delivery Address */}
                                    {isDeliveryAvailable() && deliveryType === "delivery" && (
                                        <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                            {isEditingAddress ? (
                                                <div className="space-y-3 p-1">
                                                    <div className="relative">
                                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📍</span>
                                                        <input
                                                            autoFocus
                                                            type="text"
                                                            value={deliveryAddress}
                                                            onChange={(e) => setDeliveryAddress(e.target.value)}
                                                            placeholder="Số nhà, tên đường, phường/xã..."
                                                            className="w-full bg-[#EDF2F4] border-2 border-transparent focus:border-[#D90429]/20 rounded-2xl px-10 py-4 text-sm font-bold text-[#2B2D42] outline-none transition-all"
                                                            onKeyDown={(e) => {
                                                                if (e.key === 'Enter' && deliveryAddress.trim()) setIsEditingAddress(false);
                                                            }}
                                                        />
                                                    </div>

                                                    <button
                                                        type="button"
                                                        disabled={!deliveryAddress.trim()}
                                                        onClick={() => setIsEditingAddress(false)}
                                                        className="w-full bg-[#2B2D42] disabled:bg-gray-300 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all"
                                                    >
                                                        Xác nhận địa chỉ giao xe
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="group bg-white p-5 rounded-[1.5rem] border-2 border-[#EDF2F4] hover:border-[#D90429]/30 transition-all cursor-pointer relative overflow-hidden"
                                                    onClick={() => setIsEditingAddress(true)}>

                                                    {/* Trang trí nhẹ ở góc */}
                                                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                                                        <span className="text-xs font-black text-[#D90429]">EDIT</span>
                                                    </div>

                                                    <div className="flex items-start gap-3">
                                                        <div className="mt-1 w-8 h-8 bg-[#D90429]/10 rounded-full flex items-center justify-center text-sm">
                                                            📍
                                                        </div>
                                                        <div>
                                                            <p className="text-[10px] font-black uppercase text-[#8D99AE] tracking-tighter">
                                                                Địa điểm nhận xe tận nơi
                                                            </p>
                                                            <p className="text-sm font-black text-[#2B2D42] mt-0.5 break-words">
                                                                {deliveryAddress || "Chưa thiết lập địa chỉ"}
                                                            </p>
                                                            <span className="inline-block mt-2 text-[10px] font-black text-[#D90429] uppercase border-b border-[#D90429] pb-0.5">
                                                                Thay đổi vị trí
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* //?: Extra Fees Section */}
                                    <div className="mt-10 pt-6 border-t border-gray-100">
                                        <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)]">

                                            {/* //?: Header - Gradient nhẹ tạo sự chuyên nghiệp */}
                                            <div className="bg-gradient-to-r from-[#F8F9FA] to-white py-5 px-6 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-2 h-2 bg-[#06B48B] rounded-full animate-pulse"></span>
                                                    <h3 className="text-[#2B2D42] font-black uppercase tracking-widest text-[11px]">
                                                        Lưu ý về phụ phí có thể phát sinh
                                                    </h3>
                                                </div>
                                                <span className="text-[10px] font-bold text-[#8D99AE] bg-gray-100 px-3 py-1 rounded-full uppercase">Minh bạch 100%</span>
                                            </div>

                                            {/* //?: Fee Grid - Chia thành lưới 2 cột để tiết kiệm diện tích */}
                                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">

                                                {/*//?: Phí cầu đường & Nhiên liệu (Nhóm chi phí vận hành) */}
                                                <div className="space-y-6">
                                                    <div className="group transition-all">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <h4 className="font-black text-[#2B2D42] text-[13px] uppercase flex items-center gap-2">
                                                                <span className="text-sm">🛣️</span> Phí cầu đường
                                                            </h4>
                                                            <span className="text-[10px] font-black text-[#8D99AE] italic">Theo thực tế</span>
                                                        </div>
                                                        <p className="text-[11px] text-[#8D99AE] leading-relaxed pl-7">
                                                            Vui lòng thanh toán các khoản phí BOT/Cầu đường phát sinh qua thẻ Epass/VETC hoặc tiền mặt.
                                                        </p>
                                                    </div>

                                                    <div className="group transition-all">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <h4 className="font-black text-[#2B2D42] text-[13px] uppercase flex items-center gap-2">
                                                                <span className="text-sm">⛽</span> Nhiên liệu
                                                            </h4>
                                                            <span className="text-[13px] font-black text-[#D90429]">Chênh lệch x 1.2</span>
                                                        </div>
                                                        <p className="text-[11px] text-[#8D99AE] leading-relaxed pl-7">
                                                            Mức nhiên liệu khi trả cần tương đương khi nhận. Phụ thu 20% phí phục vụ nếu trả thiếu.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/*//?: Phí trả trễ & Vệ sinh (Nhóm quy định thời gian & sạch sẽ) */}
                                                <div className="space-y-6">
                                                    <div className="group transition-all">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <h4 className="font-black text-[#2B2D42] text-[13px] uppercase flex items-center gap-2">
                                                                <span className="text-sm">🕒</span> Trả xe trễ
                                                            </h4>
                                                            <span className="text-[13px] font-black text-[#2B2D42]">190k<span className="text-[10px] font-bold text-[#8D99AE]">/giờ</span></span>
                                                        </div>
                                                        <p className="text-[11px] text-[#8D99AE] leading-relaxed pl-7">
                                                            Áp dụng tối đa 5 giờ trễ. Quá 5 giờ sẽ tính bằng giá thuê 01 ngày (có thông báo trước).
                                                        </p>
                                                    </div>

                                                    <div className="group transition-all">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <h4 className="font-black text-[#2B2D42] text-[13px] uppercase flex items-center gap-2">
                                                                <span className="text-sm">🧼</span> Vệ sinh xe
                                                            </h4>
                                                            <span className="text-[13px] font-black text-[#2B2D42]">150k - 500k</span>
                                                        </div>
                                                        <p className="text-[11px] text-[#8D99AE] leading-relaxed pl-7">
                                                            Phí khử mùi hôi (thuốc lá/hải sản) hoặc vệ sinh bùn đất nghiêm trọng trong khoang máy.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* //?:Highlight - Quá Km & Cuối tuần (Những phí thường gặp nhất) */}
                                            <div className="bg-[#F8F9FA] p-6 border-t border-gray-100 flex flex-col md:flex-row gap-6">
                                                <div className="flex-1 flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100">
                                                    <div className="w-10 h-10 bg-[#EDF2F4] rounded-full flex items-center justify-center text-xl">📍</div>
                                                    <div>
                                                        <p className="text-[8px] font-black uppercase text-[#8D99AE]">Vượt giới hạn Km</p>
                                                        <p className="text-sm font-black text-[#2B2D42]">3.000đ <span className="text-xs font-medium text-gray-400">/ mỗi km phát sinh</span></p>
                                                    </div>
                                                </div>

                                                <div className="flex-1 flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100">
                                                    <div className="w-10 h-10 bg-[#D90429]/5 rounded-full flex items-center justify-center text-xl text-[#D90429]">📅</div>
                                                    <div>
                                                        <p className="text-[8px] font-black uppercase text-[#8D99AE]">Phụ thu cuối tuần</p>
                                                        <p className="text-sm font-black text-[#D90429]">100.000đ <span className="text-xs font-medium text-gray-400">/ Thứ 7 & CN</span></p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* //?: Footer Note */}
                                            <div className="py-4 text-center">
                                                <p className="text-[10px] text-gray-400 font-medium">
                                                    * Tất cả phụ phí được thỏa thuận trực tiếp với chủ xe và thanh toán khi kết thúc chuyến đi.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showloginModel && (
                <div className="fixed inset-0 bg-[#2B2D42]/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
                    {/* Lớp overlay click để đóng nhanh (tùy chọn) */}
                    <div className="absolute inset-0" onClick={() => setShowLoginModal(false)}></div>

                    <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] p-8 text-center shadow-[0_20px_60px_rgba(0,0,0,0.2)] animate-in zoom-in duration-300">

                        {/* Icon với hiệu ứng đổ bóng nhẹ */}
                        <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-[#D90429]/5 flex items-center justify-center text-4xl shadow-inner">
                            <span className="animate-bounce-slow">🔒</span>
                        </div>

                        <h2 className="text-2xl font-black text-[#2B2D42] mb-3 tracking-tight">
                            Bạn cần phải đăng nhập
                        </h2>

                        <p className="text-[#8D99AE] text-sm leading-relaxed mb-8 px-2">
                            Chỉ cần đăng nhập một bước nữa để xác nhận thông tin và bảo mật đơn đặt xe của bạn.
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => navigate("/login")}
                                className="w-full bg-[#D90429] text-white py-4 rounded-2xl font-black uppercase text-[11px] tracking-[0.1em] shadow-[0_8px_20px_rgba(217,4,41,0.25)] hover:bg-[#b30322] active:scale-95 transition-all"
                            >
                                Đăng nhập để đặt xe
                            </button>

                            <button
                                onClick={() => setShowLoginModal(false)}
                                className="w-full bg-transparent text-[#8D99AE] py-3 rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:text-[#2B2D42] transition-colors"
                            >
                                Quay lại xem thêm
                            </button>
                        </div>

                        {/* Hint nhỏ dưới cùng */}
                        <div className="mt-8 pt-6 border-t border-gray-50">
                            <p className="text-[10px] text-gray-400 font-medium italic">
                                * Bạn sẽ được quay lại trang này sau khi đăng nhập thành công.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default RentCarListDetail