import { useEffect, useState } from "react";
import Logo from "../components/Logo";
import icon from "../assets/thumbnail/bmw.jpg"
import RentCarReg from "../assets/thumbnail/RentRegister.jpg"
import { useLocation } from "react-router";
type Props = {
    image: string;
    description: string;
};
type CarData = {
    Toyota: Car[];
    Hyundai: Car[];
    Kia: Car[];
};
export default function ConsignCarForm() {
    const carData: CarData = {
        Toyota: [
            { name: "Vios", price: 500000 },
            { name: "Camry", price: 900000 },
            { name: "Fortuner", price: 1200000 },
        ],
        Hyundai: [
            { name: "Accent", price: 450000 },
            { name: "Elantra", price: 700000 },
            { name: "SantaFe", price: 1100000 },
        ],
        Kia: [
            { name: "Morning", price: 400000 },
            { name: "Cerato", price: 650000 },
            { name: "Sorento", price: 1000000 },
        ],
    };

    const [form, setForm] = useState({
        name: "",
        phone: "",
        brand: "",
        model: "",
        year: "2026",
        odo: "",
        city: "Hồ Chí Minh",
        district: "",
        days: "",
        referral: "",
    });

    const [brand, setBrand] = useState("Toyota");
    const [model, setModel] = useState("Vios");
    const [year, setYear] = useState("2022");
    const [usage, setUsage] = useState("low");
    const [income, setIncome] = useState<number | null>(null);
    const { pathname } = useLocation();

    const models = carData[brand as keyof typeof carData];

    const handleCalculate = () => {
        const selectedCar = models.find((c) => c.name === model);
        if (!selectedCar) return;

        let days = 0;
        if (usage === "low") days = 3;
        if (usage === "medium") days = 7;
        if (usage === "high") days = 20;

        setIncome(selectedCar.price * days);
    };
    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        console.log(form);
    };
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }, [pathname])
    return (
        <div className=" min-h-screen">

            {/* //!: Section 1 - Consign Car Calculator */}
            <div className="bg-[#EDF2F4]/50 py-20">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    {/* //INFO: LEFT - CALCULATOR */}
                    <div className="order-2 lg:order-1">
                        <div className="mb-8">
                            <h2 className="text-4xl font-black text-[#2B2D42] leading-tight uppercase tracking-tighter">
                                Cho thuê xe nhẹ nhàng <br />
                                <span className="text-[#D90429]">thu nhập thảnh thơi</span>
                            </h2>
                            <div className="w-20 h-1.5 bg-[#D90429] mt-4 rounded-full"></div>
                            <p className="text-[#8D99AE] mt-6 font-medium">
                                Gia nhập cộng đồng 5,000+ chủ xe tại RentalCar và bắt đầu tối ưu hóa nguồn tài sản nhàn rỗi của bạn ngay hôm nay.
                            </p>
                        </div>

                        <div className="bg-white p-8  shadow-[0_20px_50px_rgba(43,45,66,0.05)] border border-[#8D99AE]/10 space-y-6">

                            {/* Brand + Model + Year */}
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#8D99AE] uppercase ml-2">Hãng xe</label>
                                    <select
                                        value={brand}
                                        onChange={(e) => {
                                            const newBrand = e.target.value;
                                            setBrand(newBrand);
                                            setModel(carData[newBrand][0].name);
                                        }}
                                        className="w-full bg-[#EDF2F4] border-none  px-4 py-3 text-sm font-bold text-[#2B2D42] focus:ring-2 focus:ring-[#D90429] transition-all outline-none appearance-none cursor-pointer"
                                    >
                                        {Object.keys(carData).map((b) => (
                                            <option key={b}>{b}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#8D99AE] uppercase ml-2">Dòng xe</label>
                                    <select
                                        value={model}
                                        onChange={(e) => setModel(e.target.value)}
                                        className="w-full bg-[#EDF2F4] border-none  px-4 py-3 text-sm font-bold text-[#2B2D42] focus:ring-2 focus:ring-[#D90429] transition-all outline-none appearance-none cursor-pointer"
                                    >
                                        {models.map((m) => (
                                            <option key={m.name}>{m.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#8D99AE] uppercase ml-2">Đời xe</label>
                                    <select
                                        value={year}
                                        onChange={(e) => setYear(e.target.value)}
                                        className="w-full bg-[#EDF2F4] border-none  px-4 py-3 text-sm font-bold text-[#2B2D42] focus:ring-2 focus:ring-[#D90429] transition-all outline-none appearance-none cursor-pointer"
                                    >
                                        {["2020", "2021", "2022", "2023", "2024"].map((y) => (
                                            <option key={y}>{y}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Usage Intensity */}
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-[#8D99AE] uppercase ml-2">Tần suất cho thuê dự kiến</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { key: "low", label: "Cuối tuần" },
                                        { key: "medium", label: "Trong tuần" },
                                        { key: "high", label: "Full tháng" },
                                    ].map((item) => (
                                        <button
                                            key={item.key}
                                            onClick={() => setUsage(item.key)}
                                            className={`py-3  border-2 text-xs font-black uppercase tracking-wider transition-all duration-300 ${usage === item.key
                                                ? "bg-[#2B2D42] text-white border-[#2B2D42] shadow-lg shadow-[#2B2D42]/20"
                                                : "bg-white text-[#8D99AE] border-[#EDF2F4] hover:border-[#D90429]/30"
                                                }`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Calculate Button */}
                            <button
                                onClick={handleCalculate}
                                className="w-full bg-[#D90429] hover:bg-[#EF233C] text-white py-4  font-black uppercase tracking-widest shadow-xl shadow-red-500/20 active:scale-[0.98] transition-all"
                            >
                                Tính thu nhập ngay
                            </button>

                            {/* Result Display */}
                            {income && (
                                <div className="mt-6 p-6 bg-gradient-to-br from-[#2B2D42] to-[#1A1C2C] text-center relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" /><path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" /></svg>
                                    </div>
                                    <p className="text-[#8D99AE] text-[10px] font-black uppercase tracking-widest mb-1 relative z-10">Lợi nhuận ước tính</p>
                                    <p className="text-3xl font-black text-white relative z-10">
                                        {income.toLocaleString()} <span className="text-[#D90429]">VNĐ</span>
                                    </p>
                                    <p className="text-[#8D99AE] text-[10px] mt-2 italic">*Kết quả dựa trên dữ liệu thực tế tại khu vực của bạn</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* //INFO: RIGHT - IMAGE & BADGE */}
                    <div className="order-1 lg:order-2 relative">
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#D90429]  mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                        <img
                            src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2"
                            className=" h-[520px] w-full object-cover shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                            alt="car owner"
                        />
                    </div>
                </div>
            </div>

            {/* //!: Section 2 - Benefits of Consign Car */}
            <div className="bg-[#2B2D42] py-24 relative overflow-hidden">
                {/* //INFO: Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 bg-[#D90429] rounded-full filter blur-[120px]"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-[150px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Header Section */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase mb-6 leading-tight">
                            Hỗ trợ công nghệ <br />
                            <span className="text-[#D90429]">chống trộm thông minh</span>
                        </h2>
                        <div className="w-24 h-1.5 bg-[#D90429] mx-auto rounded-full mb-8"></div>
                        <p className="text-[#8D99AE] text-lg font-medium leading-relaxed">
                            <span className="text-white font-bold">RentalCar <span className="text-[#D90429]">Smart</span></span> mang đến giải pháp bảo vệ phương tiện 24/7.
                            Giám sát trực quan theo thời gian thực, giúp chủ xe an tâm tuyệt đối mọi lúc, mọi nơi.
                        </p>
                    </div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Định vị GPS", desc: "Theo dõi vị trí chính xác 24/7", icon: "📡" },
                            { title: "Cảnh báo mở cửa", desc: "Thông báo ngay khi có đột nhập", icon: "🔔" },
                            { title: "Ngắt điện từ xa", desc: "Dừng xe khẩn cấp qua ứng dụng", icon: "⚡" },
                            { title: "Lịch sử lộ trình", desc: "Lưu trữ hành trình chi tiết", icon: "🗺️" }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all duration-500 hover:-translate-y-3"
                            >
                                {/* Glow Effect on Hover */}
                                <div className="absolute inset-0 bg-[#D90429]/20 opacity-0 group-hover:opacity-100 rounded-[2rem] blur-2xl transition-opacity"></div>

                                <div className="relative z-10 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#D90429] to-[#EF233C] rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-red-600/20 mb-6 group-hover:scale-110 transition-transform">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-white font-black uppercase tracking-wider mb-2 text-sm">
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#8D99AE] text-xs font-medium leading-loose">
                                        {feature.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* App Preview Hint */}
                    <div className="mt-16 flex justify-center">
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                            <span className="text-white text-xs font-bold uppercase tracking-widest">Hệ thống đang hoạt động ổn định</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* //!: Section 3 - Consign Car Registration Form */}
            <div className="bg-white py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 space-y-24">

                    {/* //INFO: SECTION 1 - SUPPORT A-Z (Image Left) */}
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                        {/* Left - Image with Decorative Frame */}
                        <div className="w-full md:w-1/2 relative group">
                            <div className="absolute -inset-4 bg-[#EDF2F4] rounded-[2.5rem] transform -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                            <img
                                src={""} // Thay bằng ảnh thực tế hỗ trợ khách hàng
                                alt="support a-z"
                                className="relative w-full h-[350px] lg:h-[450px] object-cover rounded-[2rem] shadow-2xl z-10"
                            />
                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 -right-6 bg-[#D90429] text-white p-6 rounded-2xl z-20 shadow-xl hidden lg:block">
                                <p className="text-2xl font-black italic uppercase leading-none">24/7</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest mt-1">Hỗ trợ tận tâm</p>
                            </div>
                        </div>

                        {/* Right - Content */}
                        <div className="w-full md:w-1/2 space-y-6">
                            <div className="inline-block px-4 py-1.5 bg-[#EF233C]/10 rounded-full">
                                <span className="text-[#D90429] text-xs font-black uppercase tracking-[0.2em]">Trải nghiệm thảnh thơi</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-black text-[#2B2D42] leading-tight uppercase tracking-tighter">
                                Hỗ trợ toàn diện <br />
                                <span className="text-[#D90429]">từ A đến Z</span>
                            </h2>
                            <div className="w-16 h-1.5 bg-[#2B2D42] rounded-full"></div>
                            <p className="text-[#8D99AE] leading-relaxed font-medium text-lg">
                                <span className="text-[#2B2D42] font-bold">RentalCar</span> mang đến một quy trình vận hành khép kín.
                                Chúng tôi lo liệu mọi khâu: từ tiếp cận khách hàng tiềm năng, xử lý thủ tục pháp lý đến
                                giám sát hành trình và giải quyết sự cố phát sinh.
                            </p>
                            <ul className="space-y-3">
                                {['Kết nối khách hàng tự động', 'Hợp đồng điện tử nhanh chóng', 'Bảo hiểm chuyến đi toàn diện'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-[#2B2D42] font-bold text-sm uppercase italic">
                                        <span className="text-[#D90429]">✔</span> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* //INFO: SECTION 2 - AUTONOMY (Image Right) */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20">
                        {/* Right - Image with Decorative Frame */}
                        <div className="w-full md:w-1/2 relative group">
                            <div className="absolute -inset-4 bg-[#2B2D42]/5 rounded-[2.5rem] transform rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                            <img
                                src={"icon2"} // Thay bằng ảnh chủ xe cầm chìa khóa/app
                                alt="full autonomy"
                                className="relative w-full h-[350px] lg:h-[450px] object-cover rounded-[2rem] shadow-2xl z-10"
                            />
                        </div>

                        {/* Left - Content */}
                        <div className="w-full md:w-1/2 space-y-6 text-right md:text-left">
                            <div className="inline-block px-4 py-1.5 bg-[#2B2D42]/10 rounded-full">
                                <span className="text-[#2B2D42] text-xs font-black uppercase tracking-[0.2em]">Quyền làm chủ tuyệt đối</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-black text-[#2B2D42] leading-tight uppercase tracking-tighter">
                                Toàn quyền <br />
                                <span className="text-[#D90429]">chủ động quản lý</span>
                            </h2>
                            <div className="w-16 h-1.5 bg-[#2B2D42] rounded-full ml-auto md:ml-0"></div>
                            <p className="text-[#8D99AE] leading-relaxed font-medium text-lg">
                                Không yêu cầu ký gửi xe cố định. Bạn hoàn toàn làm chủ tài sản của mình thông qua ứng dụng.
                                Tự do thiết lập lịch trống, duyệt khách thuê và sắp xếp kế hoạch sử dụng xe
                                cho nhu cầu cá nhân bất cứ lúc nào.
                            </p>
                            <div className="flex flex-wrap justify-end md:justify-start gap-4">
                                <div className="px-6 py-4 bg-[#EDF2F4] rounded-2xl border-b-4 border-[#D90429]">
                                    <p className="text-[#2B2D42] font-black text-xl leading-none">0%</p>
                                    <p className="text-[#8D99AE] text-[10px] font-bold uppercase mt-1">Phí ký gửi</p>
                                </div>
                                <div className="px-6 py-4 bg-[#EDF2F4] rounded-2xl border-b-4 border-[#2B2D42]">
                                    <p className="text-[#2B2D42] font-black text-xl leading-none">100%</p>
                                    <p className="text-[#8D99AE] text-[10px] font-bold uppercase mt-1">Quyền làm chủ</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* //!: Section 4 - Consign Car Registration Form */}
            <div className="relative w-full min-h-screen flex items-center justify-center py-20">
                {/* Background Image with Overlay */}
                <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={RentCarReg}
                    alt="Rent Car Registration"
                />
                <div className="absolute inset-0 bg-[#2B2D42]/60 backdrop-blur-[2px]"></div>

                {/* Form Container */}
                <div className="relative w-full max-w-5xl mx-auto px-4 z-10">
                    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col md:flex-row">

                        {/* Left Side: Branding/Incentive */}
                        <div className="hidden md:flex md:w-1/3 bg-[#D90429] p-10 flex-col justify-between text-white">
                            <div>
                                <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-4">
                                    Trở thành <br />Đối tác
                                </h3>
                                <div className="w-12 h-1 bg-white rounded-full mb-6"></div>
                                <p className="text-white/80 text-sm font-medium leading-relaxed">
                                    Gia nhập mạng lưới cho thuê xe chuyên nghiệp và bắt đầu tạo nguồn thu nhập thụ động ngay hôm nay.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">✓</span>
                                    <span className="text-xs font-bold uppercase">Duyệt nhanh 48h</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">✓</span>
                                    <span className="text-xs font-bold uppercase">Bảo hiểm 24/7</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Actual Form */}
                        <div className="flex-1 p-8 md:p-12">
                            <header className="mb-8">
                                <h2 className="text-3xl font-black text-[#2B2D42] uppercase tracking-tighter">
                                    Đăng ký <span className="text-[#D90429]">Cho thuê</span>
                                </h2>
                                <p className="text-[#8D99AE] text-sm font-medium mt-2">
                                    Vui lòng điền thông tin chính xác, chuyên viên sẽ gọi lại cho bạn sớm nhất!
                                </p>
                            </header>

                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">

                                {/* Input Group: Họ tên */}
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Họ và tên *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Vd: Nguyễn Văn A"
                                        className="w-full bg-[#EDF2F4] border-2 border-transparent rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] focus:border-[#D90429] focus:bg-white transition-all outline-none"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* Input Group: SĐT */}
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Số điện thoại *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="0901 xxx xxx"
                                        className="w-full bg-[#EDF2F4] border-2 border-transparent rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] focus:border-[#D90429] focus:bg-white transition-all outline-none"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {/* Select Group: Hãng xe & Mẫu xe */}
                                <div className="grid grid-cols-2 gap-3 md:col-span-1">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Hãng xe</label>
                                        <select name="brand" className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                            <option>Toyota</option>
                                            <option>Hyundai</option>
                                            <option>Kia</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Mẫu xe</label>
                                        <select name="model" className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                            <option>Vios</option>
                                            <option>Accent</option>
                                            <option>Morning</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Select Group: Đời xe & ODO */}
                                <div className="grid grid-cols-2 gap-3 md:col-span-1">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Năm SX</label>
                                        <select name="year" className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                            {[2026, 2025, 2024, 2023].map(y => <option key={y}>{y}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Số KM (ODO)</label>
                                        <select name="odo" className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                            <option>&lt; 10k km</option>
                                            <option>10k - 50k</option>
                                            <option>&gt; 50k km</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Input Group: Khu vực */}
                                <div className="grid grid-cols-2 gap-3 md:col-span-1">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Thành phố</label>
                                        <select name="city" className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                            <option>Hồ Chí Minh</option>
                                            <option>Hà Nội</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Quận/Huyện</label>
                                        <input
                                            type="text"
                                            name="district"
                                            placeholder="Vd: Quận 7"
                                            className="w-full bg-[#EDF2F4] border-none rounded-xl px-3 py-3 text-xs font-black text-[#2B2D42] outline-none"
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Input Group: Tần suất */}
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-[#2B2D42] uppercase ml-1">Tần suất cho thuê</label>
                                    <select name="days" className="w-full bg-[#EDF2F4] border-none rounded-xl px-4 py-3 text-xs font-black text-[#2B2D42] outline-none appearance-none cursor-pointer" onChange={handleChange}>
                                        <option>Chủ yếu cho thuê (20+ ngày)</option>
                                        <option>Trung bình (10-15 ngày)</option>
                                        <option>Chỉ cuối tuần</option>
                                    </select>
                                </div>

                                {/* Submit Button */}
                                <div className="md:col-span-2 pt-4">
                                    <button
                                        type="submit"
                                        className="group relative w-full bg-[#2B2D42] hover:bg-[#D90429] text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#2B2D42]/20 overflow-hidden"
                                    >
                                        <span className="relative z-10">Gửi thông tin đăng ký</span>
                                        <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-300 group-hover:w-full"></div>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </div>

    );
}
