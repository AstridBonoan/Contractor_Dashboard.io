import { Outlet, useLocation } from 'react-router-dom'
import { DesktopSidebar } from '../components/layout/DesktopSidebar'
import { MobileBottomNav } from '../components/layout/MobileBottomNav'
import { TopBar } from '../components/layout/TopBar'

const titles = {
  '/': 'Dashboard',
  '/jobs': 'Jobs',
  '/estimates': 'Estimates',
  '/customers': 'Customers',
  '/invoices': 'Invoices',
  '/schedule': 'Team scheduling',
}

export default function DashboardLayout() {
  const { pathname } = useLocation()
  const title = titles[pathname] ?? 'Dashboard'

  return (
    <div className="flex min-h-dvh bg-navy-950">
      <DesktopSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={title} />
        <main className="flex-1 px-4 pb-28 pt-4 sm:px-6 sm:pb-8 md:pt-8">
          <Outlet />
        </main>
      </div>
      <MobileBottomNav />
    </div>
  )
}
