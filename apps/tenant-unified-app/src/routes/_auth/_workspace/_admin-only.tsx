import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/_workspace/_admin-only')({
  beforeLoad: async () => {
    // TODO: Verify user role is 'Admin'
    const userRole = 'Admin' // Placeholder
    if (userRole !== 'Admin') {
      throw redirect({ to: '/work' })
    }
  },
  component: AdminOnlyLayout,
})

function AdminOnlyLayout() {
  return <Outlet />
}
