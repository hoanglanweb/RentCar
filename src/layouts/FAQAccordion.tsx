import React from 'react'
import { useState } from 'react';
type FAQ = {
    question: string;
    answer: string;
};
function FAQAccordion() {
    const faqs: FAQ[] = [
        {
            question: "Tại sao tôi nên chọn thuê xe tự lái BonbonCar?",
            answer: "Chúng tôi cung cấp xe chất lượng, giá hợp lý và hỗ trợ 24/7.",
        },
        {
            question: "Thủ tục thuê xe bao gồm những gì?",
            answer: "Bạn cần CCCD, bằng lái và đặt cọc.",
        },
        {
            question: "Đặt cọc và hoàn cọc ra sao?",
            answer: "Cọc được hoàn lại sau khi kiểm tra xe.",
        },
        {
            question: "Vị trí nhận xe ở đâu?",
            answer: "Bạn có thể nhận xe tại nhà hoặc điểm hẹn.",
        },
    ];
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-20 px-6">
            {/* //INFO: Header Section */}
            <div className="flex flex-col items-center mb-12">
                <h2 className="text-3xl font-black text-[#2B2D42] uppercase tracking-tighter text-center">
                    Giải đáp <span className="text-[#D90429]">Thắc mắc</span>
                </h2>
                <div className="w-12 h-1.5 bg-[#D90429] mt-3 rounded-full"></div>
            </div>

            <div className="space-y-4">
                {faqs.map((item, index) => {
                    const isOpen = activeIndex === index;

                    return (
                        <div
                            key={index}
                            className={`group transition-all duration-300 rounded-2xl border ${isOpen
                                    ? "bg-white border-[#D90429] shadow-[0_10px_30px_-10px_rgba(217,4,41,0.1)]"
                                    : "bg-[#EDF2F4]/50 border-transparent hover:border-[#8D99AE]/30"
                                }`}
                        >
                            {/* Question Part */}
                            <div
                                className="flex justify-between items-center p-5 cursor-pointer"
                                onClick={() => toggle(index)}
                            >
                                <p className={`font-bold transition-colors duration-300 ${isOpen ? "text-[#D90429]" : "text-[#2B2D42]"
                                    }`}>
                                    {item.question}
                                </p>

                                {/* Icon - Custom Arrow */}
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#D90429] text-white rotate-180" : "bg-[#8D99AE]/20 text-[#2B2D42]"
                                    }`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Answer Part */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <div className="px-5 pb-5 pt-0">
                                    <div className="h-px bg-[#8D99AE]/10 w-full mb-4"></div>
                                    <p className="text-[#2B2D42]/70 text-sm leading-relaxed font-medium">
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* //INFO: Support Link */}
            <p className="text-center mt-10 text-[#8D99AE] text-sm">
                Bạn còn câu hỏi khác? <span className="text-[#D90429] font-bold cursor-pointer hover:underline">Liên hệ đội ngũ hỗ trợ ngay</span>
            </p>
        </div>
    )
}

export default FAQAccordion