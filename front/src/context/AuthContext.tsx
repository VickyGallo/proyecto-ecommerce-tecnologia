'use client'

import { IUserSession } from "@/types";
import React, { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie"
import { useRouter } from "next/navigation";

export interface IAuthContextProps {
    userData: IUserSession | null;
    setUserData: (userData: IUserSession | null ) => void
    logout: () => void;
}

export const AuthContext = createContext<IAuthContextProps>({
    userData: null,
    setUserData: () => {},
     logout: () => {},
     
});
 
export interface AuthProviderProps {
    children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const router = useRouter();
     const [userData, setUserData] = useState<IUserSession | null>(null);
     const logout = () => {
       router.push("/")
       alert("Has cerrado sesion")
       setUserData(null);
    localStorage.removeItem("userSession");
    Cookies.remove("userSession")
    localStorage.removeItem("cart")
  };

    useEffect(() => {
    if (userData?.token) {
      localStorage.setItem("userSession", JSON.stringify({token: userData.token, user: userData.user}))
      Cookies.set("userSession", JSON.stringify({token: userData.token, user: userData.user}));
    }
  }, [userData]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("userSession");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.token) {
          setUserData(parsed);
        }
      }
    } catch (err) {
      console.error("Error leyendo userSession:", err);
      localStorage.removeItem("userSession");
    }
  }, []);

  return (
    <AuthContext.Provider value={{ userData, setUserData, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);