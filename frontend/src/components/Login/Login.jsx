import React, { useState } from "react";
import { Music2 } from "lucide-react";
import { Link } from "react-router";

export default function SpotifyAuth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-[#121212] rounded-2xl p-8 shadow-2xl border border-white/5">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#1DB954] flex items-center justify-center shadow-lg">
            <Music2 className="text-black" size={32} />
          </div>

          <h1 className="text-white text-3xl font-bold mt-5">
            {isLogin ? "Log in to Spotify" : "Sign up for Spotify"}
          </h1>

          <p className="text-gray-400 text-sm mt-2 text-center">
            Enjoy your favorite music anytime.
          </p>
        </div>

        {/* Form Placeholder */}
        <div className="mt-10 space-y-5">
          {/* Example Input Skeletons */}
          <div>
            <label className="text-sm text-gray-300 mb-2 block">
              Email
            </label>

            <div className="h-12 rounded-lg bg-[#1e1e1e] border border-white/10"></div>
          </div>

          {!isLogin && (
            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Username
              </label>

              <div className="h-12 rounded-lg bg-[#1e1e1e] border border-white/10"></div>
            </div>
          )}

          <div>
            <label className="text-sm text-gray-300 mb-2 block">
              Password
            </label>

            <div className="h-12 rounded-lg bg-[#1e1e1e] border border-white/10"></div>
          </div>

          {/* Submit Button */}
          <Link to={"/"} className="w-full">
            <button className="w-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold py-3 rounded-full transition-all duration-200 mt-4">
            {isLogin ? "Log In" : "Sign Up"}
          </button>   
          </Link>
          
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-8">
          <div className="flex-1 h-px bg-white/10"></div>

          <span className="text-gray-500 text-sm">or</span>

          <div className="flex-1 h-px bg-white/10"></div>
        </div>


        {/* Toggle */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-white font-semibold ml-2 hover:underline"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}