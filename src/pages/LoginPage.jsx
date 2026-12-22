import { Link } from "react-router";

export default function LoginPage() {
  return (
    <div className='flex justify-center min-h-screen items-center bg-white p-6 text-gray-900'>
      <div className='w-full max-w-sm'>
        <h1 className='text-3xl font-semibold tracking-tight'>
          Selamat datang
        </h1>
        <p className='mt-2 text-gray-500'>Masuk untuk melanjutkan.</p>

        <form className='mt-8 space-y-6'>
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
              className='mt-1 w-full border-b border-gray-300 bg-transparent py-2 focus:border-gray-900 focus:outline-none'
            />
          </label>
          <button
            type='submit'
            className='w-full rounded-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-700'>
            Masuk
          </button>
        </form>

        <p className='mt-8 text-center text-sm text-gray-500'>
          Belum punya akun?{" "}
          <Link
            to={"/register"}
            className='font-medium text-gray-900 underline'>
            Daftar
          </Link>
        </p>
      </div>
    </div>
  );
}
