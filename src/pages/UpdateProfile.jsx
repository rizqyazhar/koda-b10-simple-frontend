import { useEffect, useState } from "react";
import API_URL from "../config/api";

export default function UpdateProfile() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!user?.id) {
          setError("Data user tidak ditemukan. Silakan login kembali.");
          return;
        }

        const response = await fetch(`${API_URL}/users/${user.id}`, {
          headers: {
            Authorization: "hello",
          },
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          setError(result.msg || "Gagal mengambil data user.");
          return;
        }

        const userData = result.data;

        setFullname(userData.fullname);
        setEmail(userData.email);

        localStorage.setItem("user", JSON.stringify(userData));
      } catch (err) {
        console.error(err);
        setError("Tidak dapat terhubung ke server.");
      } finally {
        setFetching(false);
      }
    };

    fetchUser();
  }, [user.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password && password !== confirm) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    if (password && (password.length < 8 || password.length > 16)) {
      setError("Password harus 8-16 karakter.");
      return;
    }

    const updateData = {
      fullname,
    };

    if (password) {
      updateData.password = password;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/users/${user.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: "hello",
        },
        body: JSON.stringify(updateData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.msg || "Gagal memperbarui profil.");
        return;
      }

      const updatedUser = {
        ...user,
        fullname,
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setPassword("");
      setConfirm("");
      setSuccess("Profil berhasil diperbarui!");
    } catch (err) {
      console.error(err);
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p className='text-gray-500'>Memuat profil...</p>;
  }

  return (
    <div className='flex justify-center p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>Ubah profil</h1>

        <p className='mt-2 text-gray-500'>Perbarui nama atau kata sandi.</p>

        {error && (
          <div className='mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600'>
            {error}
          </div>
        )}

        {success && (
          <div className='mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700'>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className='mt-8 space-y-6'>
          <label className='block'>
            <span className='text-sm text-gray-500'>Nama lengkap</span>

            <input
              name='fullname'
              type='text'
              required
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>Email</span>

            <input
              name='email'
              type='email'
              value={email}
              readOnly
              className='mt-1 w-full border-b border-gray-200 bg-gray-50 py-2 text-gray-500 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>
              Kata sandi baru (opsional)
            </span>

            <input
              name='password'
              type='password'
              minLength={8}
              maxLength={16}
              autoComplete='new-password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <label className='block'>
            <span className='text-sm text-gray-500'>Konfirmasi kata sandi</span>

            <input
              name='confirm'
              type='password'
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-700 disabled:opacity-50'>
            {loading ? "Menyimpan..." : "Simpan perubahan"}
          </button>
        </form>
      </div>
    </div>
  );
}
