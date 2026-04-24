import React from 'react'
import { useRef, useState } from 'react';
import { useEffect } from 'react';
type Review = {
    name: string;
    location: string;
    content: string;
    avatar: string;
};
type Step = {
    title: string;
    desc: string;
    image: string;
};
function ReviewSlider() {
    const reviews: Review[] = [
        {
            name: "Anh Hòa",
            location: "Q2, TP.HCM",
            content:
                "Anh thấy cách làm của các em rất tốt, chặt chẽ, khoa học, rõ ràng.",
            avatar: "/avatars/a1.jpg",
        },
        {
            name: "Anh Hải",
            location: "Vinhomes Central Park",
            content: "Dịch vụ tốt. Hỗ trợ khách hàng tốt.",
            avatar: "/avatars/a2.jpg",
        },
        {
            name: "Anh Nguyễn",
            location: "Thủ Đức, TP.HCM",
            content: "Đặt xe nhanh. Xe đẹp và sạch.",
            avatar: "/avatars/a3.jpg",
        },
        {
            name: "Anh Khôi",
            location: "Q2, TP.HCM",
            content: "Giá hợp lý, thời gian linh động.",
            avatar: "/avatars/a4.jpg",
        },
        {
            name: "Anh Dũng",
            location: "Q7, TP.HCM",
            content: "Hỗ trợ đặt xe nhanh, tư vấn rõ ràng.",
            avatar: "/avatars/a5.jpg",
        },
        {
            name: "Anh Dũng",
            location: "Q7, TP.HCM",
            content: "Hỗ trợ đặt xe nhanh, tư vấn rõ ràng.",
            avatar: "/avatars/a5.jpg",
        },
        {
            name: "Anh Dũng",
            location: "Q7, TP.HCM",
            content: "Hỗ trợ đặt xe nhanh, tư vấn rõ ràng.",
            avatar: "/avatars/a5.jpg",
        },
        {
            name: "Anh Dũng",
            location: "Q7, TP.HCM",
            content: "Hỗ trợ đặt xe nhanh, tư vấn rõ ràng.",
            avatar: "/avatars/a5.jpg",
        },

    ];
    const steps: Step[] = [
        {
            title: "1. Chọn và giữ chỗ",
            desc: "hàng trăm xe tại bonboncar.vn",
            image: "/steps/step1.jpg",
        },
        {
            title: "2. Thủ tục nhanh gọn",
            desc: "qua app tiện lợi",
            image: "/steps/step2.jpg",
        },
        {
            title: "3. Nhận xe dễ dàng",
            desc: "mọi lúc mọi nơi",
            image: "/steps/step3.jpg",
        },
    ];
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollTo = (index: number) => {
        if (!scrollRef.current) return;
        const cardWidth = 320;
        scrollRef.current.scrollTo({
            left: index * cardWidth,
            behavior: "smooth",
        });
        setActiveIndex(index);
    };
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % reviews.length);
            scrollTo((activeIndex + 1) % reviews.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [activeIndex]);
    return (
        <div className='bg-white mt-20'>
            {/* //INFO: SECTION 1: 3 STEPS GUIDE */}
            <div className="max-w-7xl mx-auto px-6 mb-20">
                <div className="relative h-[300px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                    {/* Background & Overlay */}
                    <img
                        src="/images/banner-car.jpg"
                        className="absolute inset-0 w-full h-full object-cover brightness-50"
                        alt="Banner guide"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2B2D42]/80 to-transparent" />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col justify-center h-full px-12">
                        <h2 className="text-3xl font-black text-white mb-8 tracking-tight uppercase italic">
                            Chỉ <span className="text-[#D90429]">3 Bước</span> <br /> để lăn bánh
                        </h2>

                        <div className="flex gap-12">
                            {steps.map((step, index) => (
                                <div key={index} className="flex items-start gap-4 max-w-[280px] group">
                                    {/* Step Number with Image */}
                                    <div className="relative flex-shrink-0">
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20 group-hover:border-[#D90429] transition-colors duration-500 shadow-lg">
                                            <img src={step.image} className="w-full h-full object-cover" alt={step.title} />
                                        </div>
                                        <span className="absolute -top-3 -left-3 w-8 h-8 bg-[#D90429] text-white flex items-center justify-center rounded-lg font-black text-sm shadow-lg">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    {/* Text Info */}
                                    <div className="text-left">
                                        <h3 className="text-white font-black text-base uppercase mb-1 tracking-wide">{step.title}</h3>
                                        <p className="text-gray-300 text-[11px] leading-relaxed font-medium">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* //INFO: SECTION 2: CUSTOMER REVIEWS */}
            <div className="bg-[#EDF2F4]/50 py-20 border-y border-[#8D99AE]/10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col items-center mb-12">
                        <h2 className="text-3xl font-black text-[#2B2D42] uppercase tracking-tighter">
                            Khách hàng <span className="text-[#D90429]">Nói gì</span>
                        </h2>
                        <div className="w-12 h-1.5 bg-[#D90429] mt-3 rounded-full"></div>
                    </div>

                    {/* Slider */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto px-4 py-8 scrollbar-hide snap-x snap-mandatory"
                    >
                        {reviews.map((item, index) => (
                            <div
                                key={index}
                                className="min-w-[320px] md:min-w-[400px] bg-white rounded-[2rem] p-8 snap-start shadow-[0_15px_40px_-15px_rgba(43,45,66,0.1)] border border-[#8D99AE]/10 flex flex-col justify-between"
                            >
                                <div>
                                    {/* Stars & Quote Icon */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex gap-1 text-[#D90429]">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className="text-sm">★</span>
                                            ))}
                                        </div>
                                        <span className="text-4xl text-[#8D99AE]/20 font-serif leading-none">“</span>
                                    </div>

                                    <p className="text-[#2B2D42] font-medium leading-relaxed italic mb-8">
                                        "{item.content}"
                                    </p>
                                </div>

                                {/* User Info */}
                                <div className="flex items-center gap-4 pt-6 border-t border-[#EDF2F4]">
                                    <img
                                        src={item.avatar}
                                        className="w-14 h-14 rounded-2xl object-cover ring-4 ring-[#EDF2F4]"
                                        alt={item.name}
                                    />
                                    <div>
                                        <p className="text-sm font-black text-[#2B2D42] uppercase tracking-wider">{item.name}</p>
                                        <p className="text-[10px] font-bold text-[#8D99AE] uppercase tracking-tighter flex items-center gap-1">
                                            <span className="text-[#D90429]">📍</span> {item.location}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Premium Pagination Dots */}
                    <div className="flex justify-center mt-10 gap-3">
                        {reviews.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollTo(index)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${activeIndex === index
                                        ? "bg-[#D90429] w-12"
                                        : "bg-[#8D99AE]/30 w-3 hover:bg-[#8D99AE]/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ReviewSlider