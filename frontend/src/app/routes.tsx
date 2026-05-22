import { createBrowserRouter, Navigate } from "react-router";
import DashboardPage from "./pages/DashBoardPage/DashboardPage";
import NewInferencePage from "./pages/NewInferencePage/NewInferencePage";
import NewVersionPage from "./pages/NewVersionPage/NewVersionPage";
import OverviewPage from "./pages/OverviewPage/OverviewPage";
import PresentationPage from "./pages/PresentationPage/PresentationPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import SignUpPage from "./pages/SignUpPage/SignUpPage";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/overview",
    element: (
      <ProtectedRoute>
        <OverviewPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/new-inference",
    element: (
      <ProtectedRoute>
        <NewInferencePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/new-version",
    element: (
      <ProtectedRoute>
        <NewVersionPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/presentation",
    element: <PresentationPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
]);
