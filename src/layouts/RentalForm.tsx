import heroImg from '../assets/thumbnail/2.jpg'
import SelfDriveForm from '../components/SelfDriveForm';
import MonthlyForm from '../components/MonthlyForm';
import { useState } from 'react';
function RentalForm() {
    const [type, setType] = useState<"self" | "monthly">("self");
    return (
        <div className="relative w-full">
            {/* //INFO: Hero Image Container */}
            <div className="relative h-[500px] md:h-[600px] overflow-hidden">
                <img
                    className="w-full h-full object-cover brightness-[0.85]"
                    src={heroImg}
                    alt="Hero Rental Car"
                />
                {/* Overlay gradient để text hoặc các thành phần khác nổi bật hơn nếu cần */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#2B2D42]/20"></div>
            </div>

            {/* //INFO: Main Booking Widget */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-16 w-full max-w-6xl px-4 z-20">
                <div className="bg-[#EDF2F4] p-2 rounded-3xl shadow-[0_30px_60px_-15px_rgba(43,45,66,0.3)] border border-white">

                    {/* Tabs Design - Đã được tinh chỉnh chuyên nghiệp */}
                    <div className="flex gap-5 mb-15 p-1.5 bg-[#8D99AE]/10 w-fit rounded-2xl">
                        <button
                            onClick={() => setType("self")}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${type === "self"
                                    ? "bg-white text-[#D90429] shadow-md transform scale-105"
                                    : "text-[#2B2D42] hover:bg-white/50"
                                }`}
                        >
                            <span className={type === "self" ? "animate-bounce" : ""}>🚗</span>
                            Thuê xe tự lái
                        </button>

                        <button
                            onClick={() => setType("monthly")}
                            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${type === "monthly"
                                    ? "bg-white text-[#D90429] shadow-md transform scale-105"
                                    : "text-[#2B2D42] hover:bg-white/50"
                                }`}
                        >
                            <span>📅</span>
                            Thuê xe theo tháng
                        </button>
                    </div>

                    {/* Nội dung Form - Thêm một lớp bọc để đổ màu nền trắng sạch sẽ */}
                    <div className="bg-white rounded-[1.25rem] shadow-inner">
                        {type === "self" ? <SelfDriveForm /> : <MonthlyForm />}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RentalForm