import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LoginForm } from "./features/auth/components/LoginForm";
import { AdminRoute } from "./components/AdminRoute";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { MainLayout } from "./components/MainLayout";
import { BarbersPage } from "./pages/BarbersPage";
import SchedulePage from "./pages/SchedulePage";
import MySchedulesPage from "./pages/MySchedulesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<MySchedulesPage />} />
          <Route
            path="barbeiros"
            element={
              <AdminRoute>
                <BarbersPage />
              </AdminRoute>
            }
          />
          <Route
            path="agendamento"
            element={
              <AdminRoute>
                <SchedulePage />
              </AdminRoute>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
