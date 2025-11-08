import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { Role } from '@/types/auth';
import { LoginPage } from '@/pages/auth/LoginPage';
import { SignupPage } from '@/pages/auth/SignupPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { BusinessListPage } from '@/pages/business/BusinessListPage';
import { BusinessCreatePage } from '@/pages/business/BusinessCreatePage';
import { BusinessEditPage } from '@/pages/business/BusinessEditPage';
import { BusinessDetailPage } from '@/pages/business/BusinessDetailPage';
import { ExpandBusinessPage } from '@/pages/expand-business/ExpandBusinessPage';
import { RecommendationsPage } from '@/pages/recommendations/RecommendationsPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { LedgerPage } from '@/pages/accounting/LedgerPage';
import { JournalPage } from '@/pages/accounting/JournalPage';
import { InventoryPage } from '@/pages/accounting/InventoryPage';
import { GSTRPage } from '@/pages/accounting/GSTRPage';
import { PayrollPage } from '@/pages/accounting/PayrollPage';
import { CustomerPage } from '@/pages/accounting/CustomerPage';
import { VendorPage } from '@/pages/accounting/VendorPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/businesses"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <BusinessListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/businesses/new"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN]}>
              <BusinessCreatePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/businesses/:id/edit"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN]}>
              <BusinessEditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/businesses/:id"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <BusinessDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/expand-business"
          element={
            <ProtectedRoute allowedRoles={[Role.USER]}>
              <ExpandBusinessPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recommendations"
          element={
            <ProtectedRoute allowedRoles={[Role.USER]}>
              <RecommendationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN]}>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/ledger"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <LedgerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/journal"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <JournalPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/inventory"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <InventoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/gstr"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <GSTRPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/payroll"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <PayrollPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/customers"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <CustomerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/accounting/vendors"
          element={
            <ProtectedRoute allowedRoles={[Role.ADMIN, Role.USER]}>
              <VendorPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

