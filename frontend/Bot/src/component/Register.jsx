import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/bot", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:4000/api/reg/register", {
        userName: formData.userName,
        email: formData.email,
        password: formData.password,
      });

      console.log("Registration successful:", response.data);
      
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      navigate("/login");
      
    } catch (err) {
      console.error("Registration error:", err);
      setError(
        err.response?.data?.message || 
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Brand & Visual */}
      <div className="md:w-1/2 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white p-8 md:p-12 flex flex-col justify-center">
        <div className="max-w-md mx-auto md:ml-12">
          {/* Brand */}
          <div className="flex items-center mb-8">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🤖</span>
            </div>
            <h1 className="ml-4 text-3xl font-bold">AI Assistant</h1>
          </div>

          {/* Tagline */}
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your AI<br />Learning Journey
          </h2>
          
          <p className="text-xl text-white/90 mb-10">
            Join thousands of users who are improving their English with our intelligent AI tutor. Get personalized lessons, instant feedback, and 24/7 practice.
          </p>

          {/* Benefits */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-4">
                <span>✓</span>
              </div>
              <span className="text-lg">Free personalized learning plan</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-4">
                <span>✓</span>
              </div>
              <span className="text-lg">Progress tracking dashboard</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-4">
                <span>✓</span>
              </div>
              <span className="text-lg">AI-powered conversation practice</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-4">
                <span>✓</span>
              </div>
              <span className="text-lg">Certificate upon completion</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12">
            <div className="w-64 h-64 bg-white/10 rounded-full blur-3xl absolute -left-20 -bottom-20"></div>
            <div className="w-64 h-64 bg-white/5 rounded-full blur-3xl absolute right-20 top-40"></div>
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="md:w-1/2 bg-white p-8 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Welcome Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Create Your Account
            </h2>
            <p className="text-gray-600 text-lg">
              Join our AI learning community
            </p>
          </div>

          {/* Register Card */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                  <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">{error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="userName"
                    placeholder="Enter your full name"
                    value={formData.userName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#667eea]/50 focus:border-[#667eea] focus:outline-none transition duration-200"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#667eea]/50 focus:border-[#667eea] focus:outline-none transition duration-200"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Create a secure password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#667eea]/50 focus:border-[#667eea] focus:outline-none transition duration-200"
                    required
                    minLength="6"
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Must be at least 6 characters long
                </p>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start mt-4">
                <input
                  type="checkbox"
                  id="terms"
                  className="h-4 w-4 text-[#667eea] focus:ring-[#667eea] border-gray-300 rounded mt-1"
                  required
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                  I agree to the{" "}
                  <button type="button" className="text-[#667eea] hover:underline">
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button type="button" className="text-[#667eea] hover:underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 mt-4 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-semibold shadow-lg hover:shadow-xl hover:opacity-95 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 mb-6 flex items-center">
              <div className="flex-1 border-t border-gray-200"></div>
              <span className="px-4 text-sm text-gray-500">Already have an account?</span>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            {/* Sign In Link */}
            <div className="text-center">
              <button
                onClick={() => navigate("/login")}
                className="w-full py-3 px-4 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:border-[#667eea] hover:text-[#667eea] transition duration-200"
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              © 2024 AI Assistant. All rights reserved.
            </p>
            <div className="mt-2 flex justify-center space-x-4">
              <a href="#" className="text-sm text-gray-500 hover:text-[#667eea] transition duration-200">
                Privacy Policy
              </a>
              <span className="text-gray-400">•</span>
              <a href="#" className="text-sm text-gray-500 hover:text-[#667eea] transition duration-200">
                Terms of Service
              </a>
              <span className="text-gray-400">•</span>
              <a href="#" className="text-sm text-gray-500 hover:text-[#667eea] transition duration-200">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;