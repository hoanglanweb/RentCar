import CarCard from "./CardComponent";
import SlickSlider from "react-slick";
import RawCars from "../../../services/data/cars.json"
import type { Car } from "../../../types/car";
import { useNavigate } from "react-router";

function CardList() {
    const navigate = useNavigate();
    const cars = RawCars as Car[];
    const Slider = SlickSlider.default || SlickSlider; // !: đảm bảo lấy đúng component
    const NextArrow = ({ onClick }: any) => (
        <div
            onClick={onClick}
            className="absolute -right-12 top-1/2 -translate-y-1/2 z-20 bg-white shadow p-2 rounded-full cursor-pointer"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </div>
    );

    const PrevArrow = ({ onClick }: any) => (
        <div
            onClick={onClick}
            className="absolute -left-15 top-1/2 -translate-y-1/2 z-20 bg-white shadow p-2 rounded-full cursor-pointer"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </div>
    );
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true, // có nút trái phải
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };
    return (
        <div className="container mx-auto px-4 py-16 mt-12 bg-[#EDF2F4]/30">
            {/* //INFO: Header Section */}
            <div className="flex flex-col items-center mb-10">
                <h2 className="text-3xl md:text-4xl font-black text-[#2B2D42] mb-2 tracking-tight">
                    Xe Có <span className="text-[#D90429]">Ngay</span>
                </h2>
                <div className="w-20 h-1.5 bg-[#D90429] rounded-full"></div>
                <p className="mt-4 text-[#8D99AE] font-medium text-center max-w-lg">
                    Những dòng xe đời mới, bảo dưỡng định kỳ, sẵn sàng cùng bạn chinh phục mọi cung đường.
                </p>
            </div>

            {/* //INFO: Slider Container */}
            <div className="max-w-7xl mx-auto px-4 relative group">
                <Slider {...settings} className="car-slider">
                    {cars.map((car) => (
                        <div key={car.id} className="px-3 pb-8">
                            {/* Thêm padding để tránh bóng đổ bị cắt */}
                            <CarCard car={car} />
                        </div>
                    ))}
                </Slider>

                {/* Mẹo: Bạn có thể custom mũi tên Slider ở đây để dùng màu #2B2D42 */}
            </div>

            {/* //INFO: Action Button */}
            <div className="flex justify-center mt-10">
                <button onClick={() => navigate("/rentcar")} className="group relative flex items-center gap-2 border-2 border-[#D90429] text-[#D90429] px-8 py-3 rounded-xl font-bold hover:bg-[#D90429] hover:text-white transition-all duration-300 shadow-lg shadow-red-500/10 active:scale-95">
                    XEM THÊM TẤT CẢ XE
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </button>
            </div>
        </div>
    )
}



export default CardList