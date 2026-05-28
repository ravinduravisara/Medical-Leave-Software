import { Navigate, Route, Routes } from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import EmployeeFormPage from '../pages/EmployeeFormPage';
import EmployeesPage from '../pages/EmployeesPage';
import LeaveBalancePage from '../pages/LeaveBalancePage';
import LeaveRequestPage from '../pages/LeaveRequestPage';
import LeaveRulesPage from '../pages/LeaveRulesPage';
import ReportsPage from '../pages/ReportsPage';
import SettingsPage from '../pages/SettingsPage';

import { routePaths } from './routePaths';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={routePaths.dashboard} element={<DashboardPage />} />
        <Route path={routePaths.employees} element={<EmployeesPage />} />
        <Route path={routePaths.employeeNew} element={<EmployeeFormPage />} />
        <Route path={routePaths.leaveRequest} element={<LeaveRequestPage />} />
        <Route path={routePaths.leaveBalance} element={<LeaveBalancePage />} />
        <Route path={routePaths.leaveRules} element={<LeaveRulesPage />} />
        <Route path={routePaths.reports} element={<ReportsPage />} />
        <Route path={routePaths.settings} element={<SettingsPage />} />
        <Route path="*" element={<Navigate to={routePaths.dashboard} replace />} />
      </Route>
    </Routes>
  );
}
