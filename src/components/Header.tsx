import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { logout } from '../features/auth/authSlice';

function Header() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    if (location.pathname !== "/cart") {
      navigate("/");
    }
  }
  return (
    <header className="w-full bg-[#EDF2F4] border-b border-[#8D99AE]/20 sticky top-0 z-50 shadow-sm shadow-[rgba(0,0,0,0.25)_0px_54px_55px,rgba(0,0,0,0.12)_0px_-12px_30px,rgba(0,0,0,0.12)_0px_4px_6px,rgba(0,0,0,0.17)_0px_12px_13px,rgba(0,0,0,0.09)_0px_-3px_5px]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        {/* //?: Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl border-4 border-[#D90429] rotate-45 group-hover:rotate-0 transition-all duration-300"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-[#2B2D42] rounded-full"></div>
            </div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-[#2B2D42]">
            RENTAL<span className="text-[#D90429]">CAR</span>
          </span>
        </Link>

        {/* //?: Menu & Actions */}
        <div className="flex items-center gap-10">
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-[#2B2D42]/80">
            <Link to="/ConsignCarForm" className="hover:text-[#D90429] transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#D90429] after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
              Ký gửi xe
            </Link>
            <Link to="/rentcar" className="hover:text-[#D90429] transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#D90429] after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
              Thuê xe
            </Link>
            <Link to="/index" className="hover:text-[#D90429] transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#D90429] after:left-0 after:-bottom-1 hover:after:w-full after:transition-all">
              Tuyển dụng
            </Link>
          </nav>

          {/* //?: Right side */}
          <div className="flex items-center gap-6 border-l border-[#8D99AE]/30 pl-6">
            {/*//?: Location */}
            <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#2B2D42] cursor-pointer hover:text-[#D90429] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Hồ Chí Minh</span>
            </div>

            {/*//?: Button Login */}
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D90429] text-white flex items-center justify-center">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-gray-300 rounded-lg text-sm hover:bg-red-500 hover:text-white transition"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="px-6 py-2 bg-[#2B2D42] text-[#EDF2F4] rounded-xl font-bold text-sm hover:bg-[#D90429] transition-all duration-300 shadow-md active:scale-95"
              >
                Đăng nhập
              </button>
            )}
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header