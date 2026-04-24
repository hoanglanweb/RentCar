// pages/Register.tsx
import { register } from "../features/auth/authSlice";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks/useAppSelector";

export default function Register() {

    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { loading } = useAppSelector((state) => state.auth);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = await dispatch(register({ email, password }));

        if (register.fulfilled.match(result)) {
            navigate("/login");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#8D99AE]/20 font-sans p-4">
            <button onClick={() => navigate("/")} className="absolute top-4 left-4 bg-[#2B2D42] text-white px-4 py-2 rounded-lg hover:bg-[#D90429] transition-colors">
                ← Back
            </button>
            <div className="w-full max-w-md bg-[#EDF2F4] rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                {/* //?: Header với dải màu nhấn */}
                <div className="h-2 bg-gradient-to-r from-[#2B2D42] via-[#EF233C] to-[#D90429]"></div>

                <form onSubmit={handleSubmit} className="p-8">
                    <h2 className="text-3xl bg-gradient-to-r from-[#2B2D42] to-[#EF233C] bg-clip-text text-transparent font-extrabold mb-2 text-center">
                        Create Account
                    </h2>
                    <p className="text-[#8D99AE] text-center mb-8 text-sm">Join us today! It only takes a minute.</p>

                    <div className="space-y-5">
                        {/* //?: Email Field */}
                        <div>
                            <label className="block text-sm font-bold text-[#2B2D42] mb-1.5 ml-1">Email</label>
                            <input
                                type="email"
                                required
                                placeholder="e.g. alex@example.com"
                                className="w-full px-4 py-3 rounded-xl border-2 border-[#8D99AE]/20 focus:border-[#EF233C] focus:ring-4 focus:ring-[#EF233C]/10 outline-none text-[#2B2D42] bg-white transition-all placeholder:text-[#8D99AE]/50"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* //?: Password Field */}
                        <div>
                            <label className="block text-sm font-bold text-[#2B2D42] mb-1.5 ml-1">Password</label>
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl border-2 border-[#8D99AE]/20 focus:border-[#EF233C] focus:ring-4 focus:ring-[#EF233C]/10 outline-none text-[#2B2D42] bg-white transition-all placeholder:text-[#8D99AE]/50"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* //?: Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#D90429] hover:bg-[#EF233C] text-[#EDF2F4] font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-red-500/30 transform active:scale-[0.98] mt-4 flex items-center justify-center"
                        >
                            {loading ? (
                                <svg className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" viewBox="0 0 24 24"></svg>
                            ) : (
                                "Register Now"
                            )}
                        </button>
                    </div>

                    {/* //?: Login Link */}
                    <p className="text-center text-[#8D99AE] text-sm mt-8">
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => navigate("/login")}
                            className="text-[#D90429] font-bold cursor-pointer hover:text-[#EF233C] hover:underline transition-all"
                        >
                            Login here
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
}