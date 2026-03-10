import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({ location }) => {
    const isAuthenticated = true
    if (!isAuthenticated) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      })
    }
  },
  component: AuthenticatedLayout,
})

function AuthenticatedLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <div className="flex h-screen w-screen p-0 sm:p-4 gap-4 bg-[var(--bg-base)] overflow-hidden">
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="flex flex-1 flex-col gap-4 overflow-hidden h-full">
        <Header onMenuClick={() => setIsMobileOpen(true)} />
        <main className="flex-1 island-shell rounded-[2rem] sm:rounded-[2.5rem] overflow-y-auto p-6 sm:p-8 lg:p-12 relative flex flex-col mx-4 mb-4 sm:mx-0 sm:mb-0">
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </div>
  )
}
