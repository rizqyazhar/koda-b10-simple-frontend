import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import LoginPage from "./pages/LoginPage";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      index: true,
      element: <Navigate to={"/login"} />,
    },
  ]);

  return <RouterProvider router={router} />;
}
