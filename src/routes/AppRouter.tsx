import { Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "../features/dashboard/DashboardPage";
import VendorListPage from "../features/vendors/VendorListPage";
import VendorDetailsPage from "../features/vendors/VendorDetailsPage";
import Layout from "../components/Layout";

export default function AppRouter() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/vendors" element={<VendorListPage />} />
        <Route path="/vendors/:id" element={<VendorDetailsPage />} />
      </Routes>
    </Layout>
  );
}
