import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/')({
  beforeLoad: async () => {
    // In a real app, this would check the user's role from the JWT
    const userRole = 'Employee' // or 'Admin'
    
    if (userRole === 'Admin') {
      throw redirect({ to: '/admin' })
    } else {
      throw redirect({ to: '/work' })
    }
  },
})
