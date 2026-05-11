import { createHashRouter } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import JobsPage from './pages/JobsPage'
import EstimatesPage from './pages/EstimatesPage'
import CustomersPage from './pages/CustomersPage'
import InvoicesPage from './pages/InvoicesPage'
import SchedulePage from './pages/SchedulePage'

export const router = createHashRouter([
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'jobs', element: <JobsPage /> },
      { path: 'estimates', element: <EstimatesPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'invoices', element: <InvoicesPage /> },
      { path: 'schedule', element: <SchedulePage /> },
    ],
  },
])
