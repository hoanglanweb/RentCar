import React, { useState } from 'react'
import { login } from '../features/auth/authSlice';
import type { RootState } from '../app/store';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
function Login() {

    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state: RootState) => state.auth);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = await dispatch(login({ email, password }));

        if (login.fulfilled.match(result)) {
            navigate("/"); //!: chuyển về trang chính
        }
    };
    const navigate = useNavigate();
    const handleRegister = () => {
        navigate('/register');
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#8D99AE]/20 font-sans p-4">
            <button onClick={() => navigate("/")} className="absolute top-4 left-4 bg-[#2B2D42] text-white px-4 py-2 rounded-lg hover:bg-[#D90429] transition-colors">
                ← Back
            </button>
            <div className="bg-[#EDF2F4] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-[#8D99AE]/10">
                {/* //?:Thanh nhấn phía trên cùng để đồng bộ với trang Register */}
                <div className="h-2 bg-gradient-to-r from-[#2B2D42] via-[#EF233C] to-[#D90429]"></div>

                <div className="p-8">
                    <h2 className="text-3xl font-extrabold bg-gradient-to-r from-[#2B2D42] to-[#EF233C] bg-clip-text text-transparent text-center mb-2">
                        Welcome Back
                    </h2>
                    <p className="text-[#8D99AE] text-center mb-8 text-sm font-medium">Please enter your details to sign in</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* //?: Email Field */}
                        <div>
                            <label className="block mb-1.5 text-sm font-bold text-[#2B2D42] ml-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-white border-2 border-[#8D99AE]/20 rounded-xl focus:outline-none focus:border-[#EF233C] focus:ring-4 focus:ring-[#EF233C]/10 transition-all placeholder:text-[#8D99AE]/50 text-[#2B2D42]"
                                placeholder="name@company.com"
                            />
                        </div>

                        {/* //?: Password Field */}
                        <div>
                            <div className="flex justify-between items-center mb-1.5 ml-1">
                                <label className="text-sm font-bold text-[#2B2D42]">
                                    Password
                                </label>
                                <button type="button" className="text-xs font-semibold text-[#D90429] hover:underline">
                                    Forgot?
                                </button>
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-white border-2 border-[#8D99AE]/20 rounded-xl focus:outline-none focus:border-[#EF233C] focus:ring-4 focus:ring-[#EF233C]/10 transition-all placeholder:text-[#8D99AE]/50 text-[#2B2D42]"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* //?: Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#D90429] hover:bg-[#EF233C] text-[#EDF2F4] font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-red-500/30 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-2 flex items-center justify-center"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin h-5 w-5 mr-3 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                                    Verifying...
                                </span>
                            ) : 'Sign In'}
                        </button>

                        {/* //?: Error Message */}
                        {error && (
                            <div className="bg-red-50 border-l-4 border-[#D90429] p-3 rounded-r-lg animate-pulse">
                                <p className="text-[#D90429] text-xs font-bold">{error}</p>
                            </div>
                        )}

                        {/* //?: Footer Link */}
                        <p className="text-center text-[#8D99AE] text-sm mt-8">
                            Don't have an account?{' '}
                            <button
                                type="button"
                                onClick={handleRegister}
                                className="text-[#D90429] font-bold hover:text-[#EF233C] hover:underline transition-colors"
                            >
                                Create one now
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;