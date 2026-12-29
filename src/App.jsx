import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import HomeLayout from "./layouts/HomeLayout";
import UpdateProfile from "./pages/UpdateProfile";
import DeleteAccount from "./pages/DeleteAccount";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to='/login' replace />;
  }

  return children;
}

export default function App() {
  const router = createBrowserRouter([
    {
      index: true,
      element: <Navigate to='/login' replace />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/register",
      element: <RegisterPage />,
    },
    {
      path: "/home",
      element: (
        <ProtectedRoute>
          <HomeLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Navigate to='profile' replace />,
        },
        {
          path: "profile",
          element: <UpdateProfile />,
        },
        {
          path: "delete-account",
          element: <DeleteAccount />,
        },
      ],
    },
    {
      path: "*",
      element: <Navigate to='/login' replace />,
    },
  ]);

  return <RouterProvider router={router} />;
}
