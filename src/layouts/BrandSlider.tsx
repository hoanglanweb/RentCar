import { useRef } from 'react';
// import type { Brand } from '../types/car';
import brands from '../services/data/Brand.json'


function BrandSlider() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 250;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };
    return (
        <div className="bg-[#EDF2F4]/50 py-16 border-y border-[#8D99AE]/10">
            <div className="max-w-7xl mx-auto px-6">

                {/* //INFO: Header Section */}
                <div className="flex flex-col items-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-black text-[#2B2D42] uppercase tracking-tighter">
                        Thương hiệu <span className="text-[#D90429]">Ưa Chuộng</span>
                    </h2>
                    <div className="w-12 h-1 bg-[#D90429] mt-2 rounded-full"></div>
                </div>

                <div className="relative group">
                    {/* Button Left - Custom Design */}
                    <button
                        onClick={() => scroll("left")}
                        className="absolute -left-14 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-xl w-10 h-10 flex items-center justify-center border border-[#8D99AE]/20 text-[#2B2D42] hover:bg-[#D90429] hover:text-white transition-all opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Slider Container */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide px-2 py-4 scroll-smooth"
                    >
                        {brands.map((brand, index) => (
                            <div
                                key={index}
                                className="min-w-[160px] bg-white border border-[#8D99AE]/10 rounded-2xl p-6 flex flex-col items-center justify-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group/card"
                            >
                                <div className="h-12 w-full flex items-center justify-center mb-4">
                                    <img
                                        src={brand.logo}
                                        alt={brand.name}
                                        className="h-full object-contain filter grayscale group-hover/card:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#8D99AE] group-hover/card:text-[#2B2D42] transition-colors">
                                    {brand.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Button Right - Custom Design */}
                    <button
                        onClick={() => scroll("right")}
                        className="absolute -right-14 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-xl w-10 h-10 flex items-center justify-center border border-[#8D99AE]/20 text-[#2B2D42] hover:bg-[#D90429] hover:text-white transition-all opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BrandSlider