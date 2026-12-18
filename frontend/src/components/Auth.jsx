
import React, { useState } from "react";
import {
  Sparkles,
  Mail,
  Eye,
  EyeOff,
  User,
  Lock,
  ArrowRight,
} from "lucide-react";


function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-[#f4f8f4] bg-[radial-gradient(ellipse_at_15%_40%,#17432635,transparent_40%),radial-gradient(ellipse_at_85%_70%,#164b2825,transparent_40%),#030705]">

      {/* Navbar */}
      <header className="h-[76px] px-5 sm:px-[7%] flex items-center justify-between border-b border-white/10">

        <div className="flex items-center gap-[11px] text-[21px] font-extrabold tracking-tight">
          <div className="w-[38px] h-[38px] grid place-items-center rounded-[11px] border border-[#9aff6540] bg-[#9aff6515] text-[#a3ff65]">
            <Sparkles size={20} />
          </div>

          <span>
            DocuMind<span className="text-[#a3ff65]">.</span>
          </span>
        </div>

        <a
          href="/"
          className="text-[13px] text-[#94a398] hover:text-[#a3ff65] transition-colors"
        >
          Back to home
        </a>
      </header>

      {/* Auth Section */}
      <main className="flex-1 flex items-center justify-center px-5 py-11">

        <div className="w-full max-w-[440px] p-[26px] sm:p-9 rounded-[20px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_20px_80px_#00000050]">

          {/* Auth Icon */}
          <div className="w-[54px] h-[54px] grid place-items-center mx-auto mb-[23px] rounded-2xl text-[#a3ff65] bg-[#9aff6515] border border-[#9aff6540] shadow-[0_0_25px_#9aff6515]">
            <Sparkles size={25} />
          </div>

          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl sm:text-[27px] font-bold tracking-tight mb-[9px]">
              {isLogin ? "Welcome back!" : "Create your account"}
            </h1>

            <p className="text-[13px] text-[#8c9c90] leading-relaxed">
              {isLogin
                ? "Continue exploring your documents with "
                : "Start your journey with "}
              <span className="text-[#a3ff65]">DocuMind.</span>
            </p>
          </div>

          {/* Form */}
          <form
            className="flex flex-col gap-[17px]"
            onSubmit={(e) => e.preventDefault()}
          >

            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#c0ccc2]">
                  Full Name
                </label>

                <div className="h-[49px] flex items-center gap-[11px] px-[14px] rounded-lg border border-white/10 bg-white/[0.03] text-[#839287] focus-within:border-[#9aff6580] focus-within:ring-2 focus-within:ring-[#9aff6510]">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full bg-transparent outline-none text-white text-[13px] placeholder:text-[#647269]"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#c0ccc2]">
                Email Address
              </label>

              <div className="h-[49px] flex items-center gap-[11px] px-[14px] rounded-lg border border-white/10 bg-white/[0.03] text-[#839287] focus-within:border-[#9aff6580] focus-within:ring-2 focus-within:ring-[#9aff6510]">
                <Mail size={17} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-transparent outline-none text-white text-[13px] placeholder:text-[#647269]"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#c0ccc2]">
                Password
              </label>

              <div className="h-[49px] flex items-center gap-[11px] px-[14px] rounded-lg border border-white/10 bg-white/[0.03] text-[#839287] focus-within:border-[#9aff6580] focus-within:ring-2 focus-within:ring-[#9aff6510]">
                <Lock size={17} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-transparent outline-none text-white text-[13px] placeholder:text-[#647269]"
                />

                <button
                  type="button"
                  className="grid place-items-center hover:text-[#a3ff65]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            {!isLogin && (
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#c0ccc2]">
                  Confirm Password
                </label>

                <div className="h-[49px] flex items-center gap-[11px] px-[14px] rounded-lg border border-white/10 bg-white/[0.03] text-[#839287] focus-within:border-[#9aff6580]">
                  <Lock size={17} />
                  <input
                    type="password"
                    placeholder="Confirm your password"
                    className="w-full bg-transparent outline-none text-white text-[13px] placeholder:text-[#647269]"
                  />
                </div>
              </div>
            )}

            {/* Remember Me */}
            {isLogin && (
              <div className="flex justify-between items-center text-[11px] text-[#9ba99e]">
                <label className="flex items-center gap-[7px]">
                  <input
                    type="checkbox"
                    className="accent-[#a3ff65]"
                  />
                  Remember me
                </label>

                <a
                  href="#forgot"
                  className="text-[#a3ff65] hover:underline"
                >
                  Forgot password?
                </a>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="h-[49px] mt-[5px] flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#b2ff70] to-[#37d978] text-[#09200f] text-[13px] font-extrabold hover:-translate-y-0.5 hover:shadow-[0_7px_25px_#65e95a35] transition-all"
            >
              {isLogin ? "Login to DocuMind" : "Create Account"}
              <ArrowRight size={17} />
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-[13px] my-[23px] text-[11px] text-[#68766d] before:flex-1 after:flex-1 before:h-px after:h-px before:bg-white/10 after:bg-white/10">
            OR CONTINUE WITH
          </div>

          {/* Google Button */}
          <button
            type="button"
            className="w-full h-[47px] flex items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-[#d5ded7] text-xs hover:bg-white/[0.07] hover:border-white/25 transition-all"
          >
            <span className="text-[17px] font-extrabold">G</span>
            Continue with Google
          </button>

          {/* Switch Login / Signup */}
          <p className="text-center text-xs text-[#89978c] mt-[25px]">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              className="ml-[5px] text-[#a3ff65] font-bold hover:underline"
              onClick={() => {
                setIsLogin(!isLogin);
                setShowPassword(false);
              }}
            >
              {isLogin ? "Sign up" : "Login"}
            </button>
          </p>

        </div>
      </main>

      {/* Footer */}
      <footer className="min-h-[55px] px-5 sm:px-[7%] py-3 border-t border-white/[0.06] flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2 text-[#65746a] text-[10px]">
        <span>DocuMind © 2026</span>
        <span>AI-powered document intelligence</span>
      </footer>

    </div>
  );
}

export default Auth;
