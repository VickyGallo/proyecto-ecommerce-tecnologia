"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, ShoppingCart, User, Search, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "../Button/Button";
import { Sheet, SheetContent, SheetTrigger } from "../Sheet/Sheet";
import Searchbar from "../Searchbar/Searchbar";

export default function Navbar() {
  const { userData, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="w-full border-b bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-700/90 backdrop-blur supports-[backdrop-filter]:bg-neutral-800/60 shadow-md">
      <div className="flex h-16 items-center justify-between px-6 md:px-10 font-inter">
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="https://ik.imagekit.io/adiiqr0k8/Tech%20e-commerce/logo_carrito.png?updatedAt=1754609734939"
            alt="Logo"
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <span className="font-semibold text-xl tracking-tight text-neutral-100 group-hover:text-gray-600 transition-colors">
            TECH Ecommerce
          </span>
        </Link>
{/* 
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/productos"
            className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors px-2 py-1 rounded-md hover:bg-neutral-700/60"
          >
            Productos
          </Link>
          <Link
            href="/categorias"
            className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors px-2 py-1 rounded-md hover:bg-neutral-700/60"
          >
            Categorías
          </Link>
        </nav> */}
<div className="flex flex-col items-center gap-4 justify-center">
<Searchbar />
{/* <div>
  <Link href="/products/1">Cellphone</Link>
  <Link href="/products/2">Laptops</Link>
  <Link href="/products/3">Headsphones</Link>
</div> */}
</div>

        <div className="flex items-center gap-2">
          {/* <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex hover:bg-neutral-700/60 text-neutral-300 hover:text-yellow-400 transition-colors"
          >
            <Search className="h-5 w-5" />
            <span className="sr-only">Buscar</span>
          </Button> */}

          {userData ? (
            <>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-neutral-700/60 text-neutral-300 hover:text-yellow-400 transition-colors"
                asChild
              >
                <Link href="/dashboard">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Dashboard</span>
                </Link>
              </Button>


              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-neutral-700/60 text-neutral-300 hover:text-yellow-400 transition-colors"
                asChild
              >
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="sr-only">Carrito</span>
                </Link>
              </Button>

              {/* LOGOUT */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex hover:bg-neutral-700/60 text-red-400 hover:text-red-500 transition-colors"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Cerrar sesión</span>
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="default"
                size="sm"
                className="hidden sm:flex bg-yellow-500 hover:bg-yellow-400 text-neutral-900 font-semibold transition-colors"
                asChild
              >
                <Link href="/login">Iniciar Sesión</Link>
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="hidden sm:flex border-neutral-500 text-neutral-200 hover:bg-neutral-700/60 hover:text-yellow-400 transition-colors"
                asChild
              >
                <Link href="/register">Registrarse</Link>
              </Button>
            </>
          )}

          {/* Menú móvil */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-neutral-700/60 text-neutral-300 hover:text-yellow-400 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[400px] bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-700/90 border-l border-neutral-700 font-inter"
            >
              <div className="flex flex-col space-y-5 mt-6">
                <div className="flex items-center gap-3 pb-4 border-b border-neutral-700">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="font-semibold text-xl tracking-tight text-neutral-100">
                    TECH Ecommerce
                  </span>
                </div>
                {/* <div className="flex flex-col gap-2">
                  <Link
                    href="/productos"
                    className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors py-3 px-3 rounded-md hover:bg-neutral-700/60"
                  >
                    Productos
                  </Link>
                  <Link
                    href="/categorias"
                    className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors py-3 px-3 rounded-md hover:bg-neutral-700/60"
                  >
                    Categorías
                  </Link>
                </div> */}

                <div className="border-t border-neutral-700 pt-4 flex flex-col gap-3">
                  {userData ? (
                    <>
                      <Link
                        href="/dashboard"
                        className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors py-3 px-3 rounded-md hover:bg-neutral-700/60 flex items-center gap-2"
                      >
                        <User className="w-5 h-5" /> Dashboard
                      </Link>
                      <Link
                        href="/cart"
                        className="text-base font-medium text-neutral-200 hover:text-yellow-400 transition-colors py-3 px-3 rounded-md hover:bg-neutral-700/60 flex items-center gap-2"
                      >
                        <ShoppingCart className="w-5 h-5" /> Carrito
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="text-base font-medium text-red-400 hover:text-red-500 transition-colors py-3 px-3 rounded-md hover:bg-neutral-700/60 flex items-center gap-2"
                      >
                        <LogOut className="w-5 h-5" /> Cerrar sesión
                      </button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="default"
                        className="justify-start h-12 bg-yellow-500 hover:bg-yellow-400 text-neutral-900 font-semibold transition-colors"
                        asChild
                      >
                        <Link href="/login">Iniciar Sesión</Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="justify-start h-12 border-neutral-500 text-neutral-200 hover:bg-neutral-700/60 hover:text-yellow-400 transition-colors"
                        asChild
                      >
                        <Link href="/register">Registrarse</Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
