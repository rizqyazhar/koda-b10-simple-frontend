import { Link } from "react-router";

export default function RegisterPage() {
  return (
    <div className='flex justify-center min-h-screen items-center bg-white p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>Buat akun</h1>
        <p className='mt-2 text-gray-500'>Isi data singkat berikut.</p>

        <form className='mt-8 space-y-6'>
          <label className='block'>
            <span className='text-sm text-gray-500'>Nama lengkap</span>
            <input
              name='fullname'
              type='text'
              required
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
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>
          <label className='block'>
            <span className='text-sm text-gray-500'>Konfirmasi kata sandi</span>
            <input
              name='confirm'
              type='password'
              required
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>
          <button
            type='submit'
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-700'>
            Daftar
          </button>
        </form>

        <p className='mt-8 text-center text-sm text-gray-500'>
          Sudah punya akun?{" "}
          <Link
            to={"/login"}
            type='button'
            className='font-medium text-gray-900 underline'>
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
