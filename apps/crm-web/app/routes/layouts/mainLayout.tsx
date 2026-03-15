
import { useEffect, useState } from 'react'
import { Outlet, useLoaderData } from 'react-router'
import { userContext, type UserContextType, userContextProvider } from "~/context";
import type { Route } from "../+types/root";
import { redirect } from 'react-router';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { useUserStore } from '~/store/useUserStore';


async function authMiddleware({ request, context }, next) {
  const cookieHeader = request.headers.get('cookie');

  const res = await fetch(`${import.meta.env.VITE_API_URL}/me`, {
    headers: {
      cookie: cookieHeader ?? '',
    },
  })

  const meData = await res.json()
  // console.log("from main layout Me Data:", meData);

  if (!meData) {

    return redirect('/signin')
  }


  context.user = meData.user;
  return await next();

}

export const middleware: Route.MiddlewareFunction[] = [authMiddleware];

export async function loader({ context }: Route.LoaderArgs) {
  return {
    user: context.user
  };
}

export default function UsersLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { user } = useLoaderData<typeof loader>();
  const setUser = useUserStore((state) => state.setUser)


  useEffect(() => {
    setUser(user);
  })


  return (
    <div className="flex h-screen w-screen p-0 sm:p-4 gap-4 bg-[var(--bg-base)] overflow-hidden">
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex flex-1 flex-col gap-4 overflow-hidden h-full relative z-10">
        <Header onMenuClick={() => setIsMobileOpen(true)} />
        <main className="flex-1 island-shell rounded-[2rem] sm:rounded-[2.5rem] overflow-y-auto p-6 sm:p-8 lg:p-12 relative flex flex-col mx-4 mb-4 sm:mx-0 sm:mb-0 z-10">
          <Outlet />
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </div>
  )
}
