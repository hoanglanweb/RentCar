import { useEffect, useState } from "react";
import RentCarCard from "../../components/RentCarCard";
import rawCars from "../../services/data/cars.json"
import type { Car } from "../../types/car";
import { useLocation } from "react-router-dom";
function RentCarList() {
    const [active, setActive] = useState(0);
    const { pathname } = useLocation();
    const cars = rawCars as Car[];
    const filters = [
        "Tất cả",
        "Sale",
        "Hình thức thuê",
        "Số chỗ",
        "Hãng xe",
        "Màu xe",
        "Loại xe",
        "Nhiên liệu",
        "Khu vực xe",
        "Xế xịn",
        "Sắp xếp",
    ];
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }, [pathname])
    return (
        <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen space-y-10">

            {/* //INFO: ADVANCED SEARCH HUB */}
            <div className="relative mt-8">
                <div className="bg-white rounded-2xl md:rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-2 flex flex-col md:flex-row items-center gap-2 border border-gray-100">

                    {/* Địa điểm */}
                    <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100 w-full group">
                        <span className="text-xl mr-3 group-hover:scale-110 transition-transform">📍</span>
                        <div className="flex flex-col flex-1">
                            <label className="text-[10px] font-black uppercase text-[#8D99AE]">Địa điểm</label>
                            <input
                                placeholder="Bạn muốn đi đâu?"
                                className="bg-transparent border-none outline-none text-sm font-bold text-[#2B2D42] placeholder:text-gray-400 w-full"
                            />
                        </div>
                    </div>

                    {/* Thời gian nhận/trả */}
                    <div className="flex-1 flex items-center px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100 w-full group">
                        <span className="text-xl mr-3 group-hover:scale-110 transition-transform">📅</span>
                        <div className="flex flex-col flex-1">
                            <label className="text-[10px] font-black uppercase text-[#8D99AE]">Thời gian nhận/trả xe</label>
                            <input
                                type="datetime-local"
                                className="bg-transparent border-none outline-none text-xs font-bold text-[#2B2D42] cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Nút Tìm Xe */}
                    <button className="w-full md:w-auto bg-[#D90429] hover:bg-[#2B2D42] text-white px-10 py-4 rounded-xl md:rounded-full font-black uppercase tracking-widest text-sm transition-all duration-300 shadow-lg shadow-red-500/20 active:scale-95">
                        Tìm xe ngay
                    </button>
                </div>
            </div>

            {/* //INFO: SMART FILTERS SECTION */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <span className="w-8 h-[2px] bg-[#D90429]"></span>
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#2B2D42]">Bộ lọc phổ biến</h3>
                </div>

                <div className="flex items-center flex-wrap gap-3">
                    {filters.map((filter, index) => (
                        <button
                            key={index}
                            onClick={() => setActive(index)}
                            className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 border-2 ${active === index
                                ? "bg-[#2B2D42] border-[#2B2D42] text-white shadow-md scale-105"
                                : "bg-white border-gray-100 text-[#8D99AE] hover:border-[#D90429] hover:text-[#D90429]"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}

                    {/* Quick Reset/More Filters */}
                    <button className="ml-auto text-[#D90429] text-xs font-bold uppercase border-b-2 border-[#D90429] hover:text-[#2B2D42] hover:border-[#2B2D42] transition-colors">
                        Xóa tất cả bộ lọc
                    </button>
                </div>
            </div>

            {/* //INFO: CAR LISTING GRID */}
            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <p className="text-[#8D99AE] text-sm font-medium">
                        Tìm thấy <span className="text-[#2B2D42] font-bold">{cars.length}</span> xe khả dụng tại khu vực của bạn
                    </p>
                    <select className="bg-transparent text-xs font-bold text-[#2B2D42] outline-none border-b border-[#2B2D42] pb-1 cursor-pointer">
                        <option>Giá thấp nhất</option>
                        <option>Đánh giá cao nhất</option>
                        <option>Xe mới nhất</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {cars.map((car) => (
                        <div key={car.id} className="transform hover:-translate-y-2 transition-all duration-300">
                            <RentCarCard car={car} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Empty State (Dành cho lúc không tìm thấy xe) */}
            {cars.length === 0 && (
                <div className="py-20 text-center space-y-4 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                    <span className="text-6xl">🚗💨</span>
                    <h4 className="text-[#2B2D42] font-black uppercase">Rất tiếc, hiện không có xe nào phù hợp!</h4>
                    <p className="text-[#8D99AE] text-sm">Hãy thử thay đổi bộ lọc hoặc địa điểm tìm kiếm khác.</p>
                </div>
            )}
        </div>
    );
}

export default RentCarList;