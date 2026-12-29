import { createBrowserRouter } from "react-router-dom";
import { RootLayout, NotFoundPage, ErrorBoundaryPage } from "@/components/RootLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "@/routes/index";
import Dashboard from "@/routes/app";
import SignIn from "@/routes/sign-in";
import SignUp from "@/routes/sign-up";

// Exported separately from the router instance so tests can match paths
// against this plain route config without rendering anything (see
// src/test/app-routing.test.tsx).
export const routes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorBoundaryPage />,
    children: [
      { index: true, element: <Index /> },
      {
        path: "app",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      { path: "sign-in", element: <SignIn /> },
      { path: "sign-up", element: <SignUp /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
