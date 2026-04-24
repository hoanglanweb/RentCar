import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks/useAppSelector";
import type { RootState } from "../app/store";

function Cart() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  //!: Nếu không có dữ liệu đặt xe, chuyển hướng về trang danh sách xe
  const bookingData = location.state;

  //!: duyệt dữ liệu đặt xe từ location state
  const { car, startDate, endDate, totalPrice, totalDays, deliveryType } = bookingData;


  const subtotal = totalPrice;
  const tax = Math.round(subtotal * 0.1);
  const discount = 0;
  const total = subtotal + tax - discount;

  const { user } = useAppSelector((state: RootState) => state.auth);
  useEffect(() => {
    if (!bookingData) {
      navigate("/rentcar");
      return;
    }

    if (!user) {
      setShowAuthModal(true);
    } else {
      setShowAuthModal(false);
    }
  }, [bookingData, user, navigate]);
  return (
    <>
      <div className="min-h-[calc(100vh-8rem)] bg-[#F8F9FA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-[#D90429] font-black">
              Thanh toán đặt xe
            </p>
            <h1 className="mt-4 text-4xl md:text-5xl font-black text-[#2B2D42]">
              Hoàn tất đơn thuê xe của bạn
            </h1>
            <p className="mt-3 text-base text-[#8D99AE] max-w-2xl mx-auto">
              Nhập thông tin thanh toán và xác nhận đặt xe nhanh chóng, an toàn
              với RentalCar.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
            <div className="space-y-6">
              <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(43,45,66,0.08)] border border-[#E9EDF3]">

                {/* //?: Payment Method Options */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-[#8D99AE] font-black mb-2">
                      Phương thức thanh toán
                    </p>
                    <h2 className="text-2xl font-black text-[#2B2D42]">
                      Chọn cách bạn muốn thanh toán
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#D90429]">
                    <span className="w-2 h-2 rounded-full bg-[#D90429]"></span>
                    100% an toàn
                  </span>
                </div>

                {/* //?: Payment Method Options */}
                <div className="grid gap-3 md:grid-cols-3">
                  {[
                    { key: "card", label: "Thẻ tín dụng" },
                    { key: "momo", label: "Momo" },
                    { key: "bank", label: "Chuyển khoản" },
                  ].map((method) => (
                    <button
                      key={method.key}
                      type="button"
                      onClick={() => setPaymentMethod(method.key)}
                      className={`rounded-3xl border px-4 py-4 text-left transition ${paymentMethod === method.key
                        ? "border-[#D90429] bg-[#FDF1F2] shadow-md"
                        : "border-[#E5E7EB] bg-white hover:border-[#D90429]"
                        }`}
                    >
                      <p className="text-sm font-black text-[#2B2D42]">{method.label}</p>
                      <p className="mt-2 text-xs text-[#8D99AE]">
                        Thanh toán nhanh và bảo mật
                      </p>
                    </button>
                  ))}
                </div>

                {/* //?: Customer Information Fields */}
                <div className="mt-10 space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                      <span>Họ và tên</span>
                      <input
                        type="text"
                        placeholder="Nguyen Van A"
                        className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                      />
                    </label>
                    <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                      <span>Số điện thoại</span>
                      <input
                        type="text"
                        placeholder="0123 456 789"
                        className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                      <span>Email</span>
                      <input
                        readOnly
                        value={user?.email}
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] outline-none cursor-default"
                      />
                    </label>
                    <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                      <span>Địa điểm nhận xe</span>
                      <input
                        readOnly
                        value={car?.location?.district || ""}
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold text-[#2B2D42] outline-none cursor-default"
                      />
                    </label>
                  </div>

                  {/* //?: Card Payment Fields */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                          <span>Số thẻ</span>
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                          />
                        </label>
                        <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                          <span>Ngày hết hạn</span>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                          />
                        </label>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                          <span>CVV</span>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                          />
                        </label>
                        <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                          <span>Ngân hàng phát hành</span>
                          <input
                            type="text"
                            placeholder="Vietcombank"
                            className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  )}
                  {/* //?: Momo Payment Fields */}
                  {paymentMethod === "momo" && (
                    <div className="space-y-4">
                      <label className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                        <span>Số điện thoại Momo</span>
                        <input
                          type="text"
                          placeholder="0987 654 321"
                          className="w-full rounded-2xl bg-[#EDF2F4] border-none px-4 py-3 text-sm text-[#2B2D42] outline-none"
                        />
                      </label>
                      <p className="text-sm text-[#8D99AE]">
                        Quét mã QR Momo hoặc nhập số điện thoại để thanh toán ngay.
                      </p>
                    </div>
                  )}
                  {/* //?: Bank Transfer Fields */}
                  {paymentMethod === "bank" && (
                    <div className="space-y-4">
                      <div className="space-y-2 text-sm font-semibold text-[#2B2D42]">
                        <p>Thông tin chuyển khoản</p>
                        <div className="rounded-2xl bg-[#EDF2F4] p-4 text-sm text-[#2B2D42]">
                          <p className="font-black">Ngân hàng: Vietcombank</p>
                          <p>Chủ tài khoản: Nguyen Van A</p>
                          <p>Số tài khoản: 123 456 789</p>
                        </div>
                      </div>
                      <p className="text-sm text-[#8D99AE]">
                        Vui lòng ghi rõ mã đơn hàng trong nội dung chuyển khoản.
                      </p>
                    </div>
                  )}

                  {/* //?: Terms and Conditions */}
                  <label className="flex items-start gap-3 mt-6 text-sm text-[#2B2D42]">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={() => setAcceptTerms(!acceptTerms)}
                      className="h-5 w-5 accent-[#D90429] rounded-md"
                    />
                    <span>
                      Tôi đồng ý với điều khoản dịch vụ và chính sách hoàn tiền của
                      RentalCar.
                    </span>
                  </label>
                </div>
              </div>
            </div>
            {/* //?: Sidebar */}
            <aside className="space-y-6">
              <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(43,45,66,0.08)] border border-[#E9EDF3]">
                <p className="text-xs uppercase tracking-[0.35em] text-[#8D99AE] font-black mb-6">
                  Tóm tắt đơn hàng
                </p>
                {/* //?: Order Summary */}
                <div className="rounded-[1.5rem] bg-[#F8F9FA] p-5 border border-[#E5E7EB]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl text-[#D90429] font-black text-2xl">
                      <img src={car?.images?.[0]} alt={car.name} />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-black text-[#2B2D42]">{car.name}</p>
                      <p className="text-sm text-[#8D99AE] mt-1">Nhận xe: {car.location.district}</p>
                      <p className="text-sm text-[#8D99AE] mt-1">Biển số: {car.licensePlate}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 text-sm text-[#2B2D42]">
                    <div className="flex justify-between">
                      <span>Thời gian thuê</span>
                      <span>{totalDays} ngày</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Giá / ngày</span>
                      <span>{car.pricePerDay.toLocaleString()}đ</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3 text-sm text-[#2B2D42]">
                  <div className="flex justify-between">
                    <span className="text-[#8D99AE]">Tạm tính</span>
                    <span>{subtotal.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8D99AE]">Thuế VAT</span>
                    <span>{tax.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8D99AE]">Giảm giá</span>
                    <span>{discount.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-dashed border-[#E5E7EB]">
                    <span className="text-base font-black text-[#2B2D42]">Tổng cộng</span>
                    <span className="text-xl font-black text-[#D90429]">{total.toLocaleString()}đ</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!acceptTerms}
                  className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-white transition-all duration-300 ${acceptTerms
                    ? "bg-[#D90429] hover:bg-[#2B2D42] shadow-xl"
                    : "bg-[#D90429]/30 cursor-not-allowed"
                    } mt-8`}
                >
                  Xác nhận thanh toán
                </button>
              </div>

              <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(43,45,66,0.08)] border border-[#E9EDF3]">
                <h3 className="text-sm font-black uppercase tracking-[0.35em] text-[#2B2D42] mb-4">
                  Bảo mật & hỗ trợ
                </h3>
                <ul className="space-y-4 text-sm text-[#8D99AE]">
                  <li className="flex gap-3">
                    <span className="text-[#D90429]">✓</span>
                    Dữ liệu thanh toán được mã hóa SSL.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#D90429]">✓</span>
                    Hỗ trợ khách hàng 24/7 qua hotline và chat.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-[#D90429]">✓</span>
                    Thanh toán linh hoạt với nhiều hình thức.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {showAuthModal && (
        <div className="fixed inset-0 bg-[#2B2D42]/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] animate-in zoom-in-95 duration-300">

            {/* Header với Icon minh họa */}
            <div className="bg-[#F8F9FA] pt-10 pb-6 text-center">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-3xl mx-auto mb-4 border border-gray-100">
                🔐
              </div>
              <h2 className="text-2xl font-black text-[#2B2D42] px-6">
                Sắp hoàn tất rồi!
              </h2>
            </div>

            <div className="p-8 pt-0 text-center">
              <p className="text-sm text-[#8D99AE] leading-relaxed mb-8">
                Vui lòng đăng nhập để bảo mật thông tin đơn đặt xe và tiến hành thanh toán an toàn.
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => navigate("/login")}
                  className="w-full bg-[#D90429] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-[0_10px_20px_rgba(217,4,41,0.2)] hover:bg-[#b30322] active:scale-[0.98] transition-all"
                >
                  Đăng nhập ngay
                </button>

                <button
                  onClick={() => navigate("/rentcar")}
                  className="w-full bg-white text-[#8D99AE] py-4 rounded-2xl font-bold text-xs uppercase hover:bg-gray-50 transition-all"
                >
                  Để sau, quay lại trang chủ
                </button>
              </div>

              {/* Footer nhỏ tạo sự an tâm */}
              <p className="mt-6 text-[10px] text-gray-400 flex items-center justify-center gap-1">
                🛡️ Thông tin của bạn được bảo mật tuyệt đối
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;