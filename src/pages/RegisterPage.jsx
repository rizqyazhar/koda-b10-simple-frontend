import { useState } from "react";
import { Link } from "react-router";

import API_URL from "../config/api";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const formData = new FormData(e.currentTarget);

    const fullname = formData.get("fullname").trim();
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const confirm = formData.get("confirm");

    if (password !== confirm) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    if (password.length < 8 || password.length > 16) {
      setError("Password harus 8-16 karakter.");
      return;
    }

    const registerData = {
      fullname,
      email,
      password,
    };

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.msg || result.message || "Registrasi gagal.");
        return;
      }

      setSuccess("Registrasi berhasil! Silakan login.");
      e.target.reset();
    } catch (err) {
      console.error("Register error:", err);
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center min-h-screen items-center bg-white p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>Buat akun</h1>

        <p className='mt-2 text-gray-500'>Isi data singkat berikut.</p>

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

        <form onSubmit={handleRegister} className='mt-8 space-y-6'>
          <label className='block'>
            <span className='text-sm text-gray-500'>Nama lengkap</span>

            <input
              name='fullname'
              type='text'
              required
              minLength={3}
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>Email</span>

            <input
              name='email'
              type='email'
              required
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
              autoComplete='new-password'
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>Konfirmasi kata sandi</span>

            <input
              name='confirm'
              type='password'
              required
              minLength={8}
              maxLength={16}
              autoComplete='new-password'
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50'>
            {loading ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className='mt-8 text-center text-sm text-gray-500'>
          Sudah punya akun?{" "}
          <Link to='/login' className='font-medium text-gray-900 underline'>
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
