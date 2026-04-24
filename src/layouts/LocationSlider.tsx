import React from 'react'
import { useRef } from 'react';
type Location = {
    name: string;
    image: string;
    cars: string;
}
function LocationSlider() {
    const locations: Location[] = [
        {
            name: "Hồ Chí Minh",
            image: "/images/hcm.jpg",
            cars: "500+ xe",
        },
        {
            name: "Bình Dương",
            image: "/images/binhduong.jpg",
            cars: "150+ xe",
        },
        {
            name: "Hà Nội",
            image: "/images/hanoi.jpg",
            cars: "150+ xe",
        },
        {
            name: "Đà Lạt",
            image: "/images/dalat.jpg",
            cars: "100+ xe",
        },
        {
            name: "Đồng Nai",
            image: "/images/dongnai.jpg",
            cars: "100+ xe",
        },
        {
            name: "Khánh Hòa",
            image: "/images/dongnai.jpg",
            cars: "100+ xe",
        },
        {
            name: "Nha Trang",
            image: "/images/dongnai.jpg",
            cars: "100+ xe",
        },
        {
            name: "Vũng Tàu",
            image: "/images/dongnai.jpg",
            cars: "100+ xe",
        },
    ];
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (dir: "left" | "right") => {
        if (!scrollRef.current) return;
        const width = 320; // width mỗi card
        scrollRef.current.scrollBy({
            left: dir === "left" ? -width : width,
            behavior: "smooth",
        });
    };
    return (
        <div className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* //INFO: Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black text-[#2B2D42] tracking-tighter uppercase">
                            Địa điểm <span className="text-[#D90429]">Nổi bật</span>
                        </h2>
                        <div className="w-20 h-1.5 bg-[#D90429] mt-3 rounded-full"></div>
                    </div>
                    <p className="text-[#8D99AE] font-medium max-w-md md:text-right">
                        Khám phá những cung đường tuyệt đẹp cùng RentalCar tại các thành phố du lịch hàng đầu Việt Nam.
                    </p>
                </div>

                <div className="relative group">
                    {/* Navigation Buttons - Tinh chỉnh icon và vị trí */}
                    <button
                        onClick={() => scroll("left")}
                        className="absolute -left-15 top-1/2 -translate-y-1/2 z-20 bg-white shadow-2xl rounded-xl w-11 h-11 flex items-center justify-center border border-[#8D99AE]/10 text-[#2B2D42] hover:bg-[#2B2D42] hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Slider */}
                    <div
                        ref={scrollRef}
                        className="flex gap-8 overflow-x-auto px-2 py-6 scrollbar-hide scroll-smooth snap-x snap-mandatory"
                    >
                        {locations.map((item, index) => (
                            <div
                                key={index}
                                className="min-w-[320px] md:min-w-[380px] group/card relative bg-[#2B2D42] rounded-[2rem] overflow-hidden snap-start shadow-xl hover:-translate-y-2 transition-all duration-500"
                            >
                                {/* Image với overlay gradient */}
                                <div className="relative h-[240px] overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700 opacity-90"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B2D42] via-transparent to-transparent"></div>

                                    {/* Car count badge */}
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
                                        <p className="text-[10px] font-black text-[#2B2D42]">🚗 {item.cars} XE SẴN CÓ</p>
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="p-6 bg-[#2B2D42]">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="text-xl font-black text-white tracking-tight mb-1">{item.name}</h3>
                                            <p className="text-[#8D99AE] text-xs font-bold uppercase tracking-widest">Việt Nam</p>
                                        </div>

                                        <button className="w-12 h-12 bg-[#D90429] text-white rounded-2xl flex items-center justify-center hover:bg-[#EF233C] transition-colors shadow-lg shadow-red-600/20 group/btn">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => scroll("right")}
                        className="absolute -right-15 top-1/2 -translate-y-1/2 z-20 bg-white shadow-2xl rounded-xl w-11 h-11 flex items-center justify-center border border-[#8D99AE]/10 text-[#2B2D42] hover:bg-[#2B2D42] hover:text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LocationSlider