import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SalesProvider } from './context/SalesContext';
import Layout from './components/Layout';
import DashboardPage from './features/dashboard/DashboardPage';
import LeadsPage from './features/leads/LeadsPage';
import OpportunitiesPage from './features/opportunities/OpportunitiesPage';
import QuotesPage from './features/quotes/QuotesPage';
import ActivitiesPage from './features/activities/ActivitiesPage';

export default function App() {
  return (
    <SalesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route path="quotes" element={<QuotesPage />} />
            <Route path="activities" element={<ActivitiesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SalesProvider>
  );
}