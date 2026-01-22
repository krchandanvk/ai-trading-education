import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { LandingPage } from "@/app/components/LandingPage";
import { LoginPage } from "@/app/components/LoginPage";
import { SignupPage } from "@/app/components/SignupPage";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import { MainDashboard } from "@/app/components/MainDashboard";
import { LearningCenter } from "@/app/components/LearningCenter";
import { ProgressPage } from "@/app/components/ProgressPage";
import { PaperTrading } from "@/app/components/PaperTrading";
import { AdminDashboard } from "@/app/components/AdminDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Dashboard Routes */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={<MainDashboard />}
          />
          <Route path="/learn" element={<LearningCenter />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route
            path="/paper-trading"
            element={<PaperTrading />}
          />
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}