import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link, useNavigate } from 'react-router';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { AuthApi } from '../features/api/AuthApi';
import { toast, Toaster } from 'sonner';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../features/slice/authSlice';

type LoginFormValues = {
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const [loginUser, { isLoading }] = AuthApi.useLoginMutation();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLoginForm: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      const response = await loginUser(data).unwrap();
      dispatch(setCredentials({ token: response.token, user: response.userInfo }));
      navigate('/');
    } catch (error: any) {
      toast.error(error?.data?.error || "Login failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 via-white to-green-100">
      <Toaster position="top-right" richColors />
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden animate-fadeIn">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left Section - Illustration */}
            <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-green-700 to-green-900 text-white p-8">
              <div className="text-center">
                <h1 className="text-4xl font-extrabold mb-3 drop-shadow-lg">Welcome Back 👋</h1>
                <p className="text-lg opacity-90">Sign in to continue your journey</p>
              </div>
            </div>

            {/* Right Section - Form */}
            <div className="flex items-center justify-center p-10">
              <div className="w-full max-w-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                  Login to Your Account
                </h2>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleLoginForm)}>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      {...register('email', {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                      })}
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-800 focus:border-green-800 transition"
                    />
                    {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                      {...register('password', {
                        required: "Password is required",
                        minLength: { value: 6, message: "Password must be at least 6 characters" }
                      })}
                      type="password"
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-800 focus:border-green-800 transition"
                    />
                    {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
                  </div>

                  {/* Forgot password */}
                  <div className="text-right">
                    <Link to="#" className="text-green-700 text-sm hover:underline">
                      Forgot your password?
                    </Link>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg shadow-lg transition transform hover:scale-[1.01]"
                  >
                    {isLoading ? <span className="loading loading-spinner"></span> : "Sign In"}
                  </button>

                  {/* Links */}
                  <div className="text-center mt-3 flex flex-col gap-2">
                    <Link to="/" className="text-green-800 hover:underline flex items-center justify-center gap-1 text-sm">
                      🏡 Back to Home
                    </Link>
                    <Link to="/register" className="text-amber-600 hover:underline text-sm">
                      Don’t have an account? Register
                    </Link>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
