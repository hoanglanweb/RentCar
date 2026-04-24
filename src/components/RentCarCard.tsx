import { useNavigate } from "react-router-dom";
function RentCarCard({ car }: { car: any }) {

    const navigate = useNavigate();
    console.log(car) // Kiểm tra dữ liệu car được truyền vào
    console.log(car.images?.[0]);
    return (
        <div
            onClick={() => navigate(`/cars/${car.id}`)}
            className="group bg-white shadow-md hover:shadow-[0_20px_40px_rgba(43,45,66,0.12)] transition-all duration-500 overflow-hidden cursor-pointer border border-[#8D99AE]/10 ml-1 mr-1 mb-4"
        >
            {/* //INFO: Image Section */}
            <div className="relative overflow-hidden">
                <img
                    src={car.images?.[2]}
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                    alt={car.name}
                />

                {/* Flash Sale Badge - Thiết kế lại sắc nét hơn */}
                {car.isFlashSale && (
                    <div className="absolute top-3 left-3 bg-[#D90429] text-white text-[10px] font-black uppercase tracking-tighter px-2.5 py-1 rounded-lg shadow-lg flex items-center gap-1">
                        <span className="animate-pulse">⚡</span> Flash Sale
                    </div>
                )}

                {/* Overlay mờ khi hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B2D42]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* //INFO: Content Section */}
            <div className="p-4">
                {/* Tên xe & Số chuyến */}
                <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-[#2B2D42] text-base truncate flex-1">{car.name}</h3>
                    <span className="text-[10px] bg-[#EDF2F4] text-[#8D99AE] px-2 py-0.5 rounded-full font-bold">
                        {car.totalTrips} chuyến
                    </span>
                </div>

                {/* Địa điểm */}
                <p className="text-xs text-[#8D99AE] flex items-center gap-1">
                    <span>📍</span> {car.location?.district}, {car.location?.city}
                </p>

                {/* Giá cả - Chỉnh lại màu sắc cho đồng bộ */}
                <div className="flex items-end gap-2 mt-4">
                    <div className="flex flex-col">
                        {car.originalPrice && (
                            <span className="text-[#8D99AE] line-through text-[11px] leading-none mb-1">
                                {car.originalPrice?.toLocaleString()}đ
                            </span>
                        )}
                        <span className="text-[#D90429] font-black text-xl leading-none">
                            {car.pricePerDay?.toLocaleString()}đ
                            <span className="text-xs font-normal text-[#8D99AE]">/ngày</span>
                        </span>
                    </div>
                </div>

                {/* Specs - Phân tách bằng icon mờ */}
                <div className="flex justify-between text-[11px] font-bold text-[#2B2D42]/70 mt-4 pt-3 border-t border-[#8D99AE]/10">
                    <div className="flex items-center gap-1">
                        <span className="opacity-50">💺</span> {car.specs?.seats} chỗ
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="opacity-50">⚙️</span>
                        {car.specs?.transmission === "automatic" ? "Số tự động" : "Số sàn"}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="opacity-50">⛽</span> {car.specs?.fuel}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RentCarCard;