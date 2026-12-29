import { useState } from "react";
import { Link, useNavigate } from "react-router";
import API_URL from "../config/api";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email").trim();
    const password = formData.get("password");

    const loginData = {
      email,
      password,
    };

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.msg || result.message || "Login gagal.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(result.data));

      localStorage.setItem("isLoggedIn", "true");

      e.target.reset();

      navigate("/home/profile", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center min-h-screen items-center bg-white p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>
          Selamat datang
        </h1>

        <p className='mt-2 text-gray-500'>Masuk untuk melanjutkan.</p>

        {/* Error Message */}
        {error && (
          <div className='mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600'>
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className='mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700'>
            {success}
          </div>
        )}

        <form onSubmit={handleLogin} className='mt-8 space-y-6'>
          <label className='block'>
            <span className='text-sm text-gray-500'>Email</span>

            <input
              name='email'
              type='email'
              required
              autoComplete='email'
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>Kata sandi</span>

            <input
              name='password'
              type='password'
              required
              minLength={8}
              maxLength={16}
              autoComplete='current-password'
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50'>
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className='mt-8 text-center text-sm text-gray-500'>
          Belum punya akun?{" "}
          <Link to='/register' className='font-medium text-gray-900 underline'>
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
