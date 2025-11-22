import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import React, { useState } from "react";

const Loginpage = () => {
  const [visible, setVisible] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white max-w-md w-full p-8 rounded-2xl shadow-lg">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to continue your learning journey</p>
        </div>

        <form>
          {/* Email Input */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email Address</label>
            <div className="flex items-center border rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <Mail className="text-gray-400 mr-2" size={20} />
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 focus:outline-none"
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Password</label>
            <div className="flex items-center border rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <Lock className="text-gray-400 mr-2" size={20} />
              <input
                type={visible ? "text" : "password"}
                placeholder="Enter your password"
                className="flex-1 focus:outline-none"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                className="ml-2 text-gray-400 hover:text-gray-600"
              >
                {visible ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex justify-between items-center mb-5 text-gray-700">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="h-4 w-4 rounded border-gray-300"
              />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline">Forgot Password?</a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
          >
            Sign In
          </button>

          {/* OAuth Buttons */}
          <div className="flex justify-evenly mt-5">
            <button
              type="button"
              className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-md mr-2 hover:bg-gray-400 transition"
            >
              GitHub
            </button>
            <button
              type="button"
              className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-md ml-2 hover:bg-gray-400 transition"
            >
              Google
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="flex justify-center mt-5 text-gray-700">
            <p>
              Don't have an account?{" "}
              <a href="#" className="text-green-600 font-semibold hover:underline">
                Sign up for free
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Loginpage;
