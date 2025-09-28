"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-200 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-yellow-500 hover:text-yellow-400">
          TECH Ecommerce
        </Link>

        {/* Links */}
        <nav className="flex flex-col sm:flex-row gap-4 text-center">
          <Link href="/" className="hover:text-yellow-400 transition-colors">Inicio</Link>
          <Link href="/products" className="hover:text-yellow-400 transition-colors">Productos</Link>
          <Link href="/cart" className="hover:text-yellow-400 transition-colors">Carrito</Link>
          <Link href="/about" className="hover:text-yellow-400 transition-colors">Nosotros</Link>
        </nav>

        {/* Redes sociales */}
        <div className="flex gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            <Twitter className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="mt-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} TECH Ecommerce — Todos los derechos reservados
      </div>
    </footer>
  );
};

export default Footer;
