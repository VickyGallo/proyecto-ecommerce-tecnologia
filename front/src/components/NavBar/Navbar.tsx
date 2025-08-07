"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, ShoppingCart, User, Search, Store } from "lucide-react"


import { Badge } from "@/components/Badge/Badge"
import { Button } from "../Button/Button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../Dropdown-menu/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "../Sheet/Sheet"

// Simulamos el estado del usuario - en tu app real esto vendría de tu sistema de auth
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const login = () => {   
    setIsAuthenticated(true)
    setUser({ name: "Juan Pérez", email: "juan@example.com", avatar: "JP" })
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  return { isAuthenticated, user, login, logout,  }
}

// Simulamos el carrito
const useCart = () => {
  const [cartItems] = useState(3) // Número de items en el carrito
  return { cartItems }
}

export default function Navbar() {
  const { isAuthenticated, user, login, logout,  } = useAuth()
  const { cartItems } = useCart()

  return (
    <header className=" w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className=" flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Store className="h-6 w-6 text-#DAA03D " />
          {/* <image href="https://ik.imagekit.io/adiiqr0k8/Tech%20e-commerce/icon.png?updatedAt=1754408747869" /> */}
          <span className="font-bold text-xl">TECH Ecommerce</span>
        </Link>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/productos" className="text-sm font-medium transition-colors hover:text-primary">
            Productos
          </Link>
          <Link href="/categorias" className="text-sm font-medium transition-colors hover:text-primary">
            Categorías
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-2">
          {/* Search Button */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-4 w-4" />
            <span className="sr-only">Buscar</span>
          </Button>

          {/* Conditional Rendering based on Authentication */}
          {isAuthenticated ? (
            <>
              {/* Cart - Only show when authenticated */}
              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/carrito">
                  <ShoppingCart className="h-4 w-4" />
                  {cartItems > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                    >
                      {cartItems}
                    </Badge>
                  )}
                  <span className="sr-only">Carrito ({cartItems} items)</span>
                </Link>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                      {user?.avatar || "U"}
                    </div>
                    <span className="sr-only">Menú de usuario</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">
                      <User className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/perfil">
                      <User className="mr-2 h-4 w-4" />
                      Mi Perfil
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/pedidos">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Mis Pedidos
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-600">
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              {/* Login and Register buttons - Only show when not authenticated */}
              <Button variant="ghost" size="sm" onClick={login} className="hidden sm:flex">
                Iniciar Sesión
              </Button>
              <Button size="sm" asChild className="hidden sm:flex">
                <Link href="/register">Registrarse</Link>
              </Button>
            </>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-4 w-4" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-4">
                {/* Logo en mobile */}
                <div className="flex items-center space-x-2 pb-4 border-b">
                  <Store className="h-6 w-6" />
                  <span className="font-bold text-xl">TiendaApp</span>
                </div>

                {/* Mobile Navigation */}
                <div className="flex flex-col space-y-2">
                  <Link
                    href="/productos"
                    className="text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                  >
                    Productos
                  </Link>
                  <Link
                    href="/categorias"
                    className="text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                  >
                    Categorías
                  </Link>
                  <Link
                    href="/buscar"
                    className="text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Search className="inline mr-2 h-4 w-4" />
                    Buscar
                  </Link>
                </div>

                <div className="border-t pt-4">
                  {isAuthenticated ? (
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-3 py-3 px-3 bg-accent/50 rounded-md mb-2">
                        <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                          {user?.avatar || "U"}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{user?.name}</p>
                          <p className="text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                      </div>
                      <Link
                        href="/carrito"
                        className="flex items-center space-x-3 text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>Carrito</span>
                        <Badge variant="secondary" className="ml-auto">
                          {cartItems}
                        </Badge>
                      </Link>
                      <Link
                        href="/dashboard"
                        className="flex items-center space-x-3 text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                      >
                        <User className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/perfil"
                        className="flex items-center space-x-3 text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                      >
                        <User className="h-4 w-4" />
                        <span>Mi Perfil</span>
                      </Link>
                      <Link
                        href="/pedidos"
                        className="flex items-center space-x-3 text-sm font-medium py-3 px-3 rounded-md hover:bg-accent transition-colors"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>Mis Pedidos</span>
                      </Link>
                      <Button
                        variant="ghost"
                        onClick={logout}
                        className="justify-start text-red-600 hover:text-red-600 hover:bg-red-50 mt-4"
                      >
                        Cerrar Sesión
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-3">
                      <Button onClick={login} className="justify-start h-12">
                        Iniciar Sesión
                      </Button>
                      <Button variant="outline" className="justify-start h-12 bg-transparent" asChild>
                        <Link href="/register">Registrarse</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
