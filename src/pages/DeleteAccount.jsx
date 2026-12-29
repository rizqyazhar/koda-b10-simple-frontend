import { useState } from "react";
import { useNavigate } from "react-router";
import API_URL from "../config/api";

export default function DeleteAccount() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!user?.id) {
      setError("Data user tidak ditemukan.");
      return;
    }

    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan.",
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/users/${user.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: "hello",
        },
        body: JSON.stringify({
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.msg || "Gagal menghapus akun.");
        return;
      }

      // Bersihkan data login setelah akun berhasil dihapus
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");

      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Delete account error:", err);
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex justify-center p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>Hapus akun</h1>

        <p className='mt-2 text-gray-500'>
          Akun yang dihapus tidak bisa dikembalikan.
        </p>

        {error && (
          <div className='mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='mt-8 space-y-6'>
          <label className='block'>
            <span className='text-sm text-gray-500'>Kata sandi</span>

            <input
              name='password'
              type='password'
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50'>
            {loading ? "Menghapus..." : "Hapus akun"}
          </button>
        </form>
      </div>
    </div>
  );
}
