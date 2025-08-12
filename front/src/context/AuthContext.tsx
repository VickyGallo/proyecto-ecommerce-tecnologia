'use client'

import { IUserSession } from "@/types";
import React, { createContext, useContext, useEffect, useState } from "react";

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
    const [userData, setUserData] = useState<IUserSession | null>(null);

     const logout = () => {
    localStorage.removeItem("userSession");
    setUserData(null);
  };

    useEffect(() => {
    if (userData?.token) {
      localStorage.setItem("userSession", JSON.stringify(userData));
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