import { Navigate, Route, Routes } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";

import Layout from "./components/Layout";

import ProtectedRoute from "./components/ProtectedRoute";

import PublicRoute from "./components/PublicRoute";

import RoleBasedRoute from "./components/RoleBasedRoute";

import AdminDashboardPage from "./pages/AdminDashboardPage";

import AdminJobsPage from "./pages/AdminJobsPage";

import AdminApplicantsPage from "./pages/AdminApplicantsPage";

import AdminCompaniesPage from "./pages/AdminCompaniesPage";

import AdminUsersPage from "./pages/AdminUsersPage";

import ApplicationsPage from "./pages/ApplicationsPage";

import BrowsePage from "./pages/BrowsePage";

import CompaniesPage from "./pages/CompaniesPage";

import HomePage from "./pages/HomePage";

import JobDetailsPage from "./pages/JobDetailsPage";

import JobsPage from "./pages/JobsPage";

import AboutPage from "./pages/AboutPage";

import ContactPage from "./pages/ContactPage";

import LoginPage from "./pages/LoginPage";

import SignupPage from "./pages/SignupPage";

import UserProfilePage from "./pages/UserProfilePage";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";

import "./App.css";

import CompanyJobsPage from "./pages/CompanyJobsPage";
import AdminQueriesPage from "./pages/AdminQueriesPage";
import OAuthSuccess from "./pages/OAuthSuccess";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/jobs" element={<JobsPage />} />

        <Route path="/jobs/:jobId" element={<JobDetailsPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/Contact" element={<ContactPage />} />

        <Route path="/browse" element={<BrowsePage />} />

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route
  path="/oauth-success"
  element={<OAuthSuccess />}
/>

 <Route path="/forgot-password" element={<ForgotPassword />} />
  <Route path="/verify-otp" element={<VerifyOtp />} />
  <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/companies" element={<CompaniesPage />} />

          <Route path="/company/:companyId" element={<CompanyJobsPage />} />

          <Route path="/applications" element={<ApplicationsPage />} />

          <Route path="/profile" element={<UserProfilePage />} />
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />

            <Route path="companies" element={<AdminCompaniesPage />} />

            <Route path="/admin/queries" element={<AdminQueriesPage />} />

            <Route path="jobs" element={<AdminJobsPage />} />

            <Route
              path="jobs/:jobId/applicants"
              element={<AdminApplicantsPage />}
            />

            <Route path="users" element={<AdminUsersPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
