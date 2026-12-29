import { Link, NavLink, Outlet, useNavigate } from "react-router";
import API_URL from "../config/api";

export default function HomeLayout() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: "hello",
        },
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");

      navigate("/login", { replace: true });
    }
  };

  const navClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <div className='min-h-screen bg-gray-50 text-gray-900'>
      {/* Navbar */}
      <header className='fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6'>
        <Link to='/home/profile' className='text-xl font-bold tracking-widest'>
          DEMO
        </Link>

        <button
          onClick={handleLogout}
          className='rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-700'>
          Logout
        </button>
      </header>

      {/* Main Layout */}
      <div className='flex min-h-screen pt-16'>
        {/* Sidebar */}
        <aside className='fixed bottom-0 left-0 top-16 w-60 border-r border-gray-200 bg-white p-5'>
          <p className='mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-gray-400'>
            Account
          </p>

          <nav className='space-y-2'>
            <NavLink to='/home/profile' className={navClass}>
              Update Profile
            </NavLink>

            <NavLink to='/home/delete-account' className={navClass}>
              Delete Account
            </NavLink>
          </nav>

          <div className='absolute bottom-6 left-5 right-5 border-t border-gray-200 pt-4'>
            <p className='truncate text-sm font-medium'>
              {user?.fullname || "User"}
            </p>
            <p className='truncate text-xs text-gray-500'>
              {user?.email || ""}
            </p>
          </div>
        </aside>

        {/* Content */}
        <main className='ml-60 min-h-[calc(100vh-4rem)] w-full p-6 md:p-10'>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
