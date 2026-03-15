import { useState } from 'react'
import { Outlet } from 'react-router'
import { userContext, userContextProvider } from "~/context";
import type { Route } from "../+types/root";
import { redirect } from 'react-router';


async function authMiddleware({ request, context }, next) {
  const cookieHeader = request.headers.get('cookie');


  const res = await fetch('http://localhost:8000/api/me', {
    headers: {
      cookie: cookieHeader ?? '',
    },
  })

  const meData = await res.json()

  // console.log("from admin Me Data:", meData);

  if (!meData) {
    userContextProvider.set(userContext, {
      isAuth: false,
      userData: {}
    });

    // const user = userContextProvider.get(userContext);
    // console.log("User Context:", user);
    // return next();

    return redirect('/signin')
  }

  userContextProvider.set(userContext, {
    isAuth: true,
    userData: meData.user
  });

  return await next();

}

export const middleware: Route.MiddlewareFunction[] = [authMiddleware];

export default function UsersLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <Outlet />
  )
}
