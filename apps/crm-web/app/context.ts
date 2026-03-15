import { createContext, RouterContextProvider } from "react-router";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null; // null if they haven't uploaded an avatar
  createdAt: string; // Using string because fetch() / res.json() keeps dates as ISO strings
  updatedAt: string;
  role: 'ADMIN' | 'USER'; // A union type is much safer than a generic 'string'
}

export interface UserContextType {
  isAuth: boolean;
  userData: User | null;
}

export const userContext = createContext<UserContextType | null>(null);
export const userContextProvider = new RouterContextProvider();
