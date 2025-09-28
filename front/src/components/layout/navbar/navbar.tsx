"use client"; // sirve p/ convertir el arch. en un componente de REACT puro, p/ poder usar hooks (useState, etc) 

import React, { useState } from 'react';
import { FaSearch, FaShoppingCart, FaFacebookF, FaInstagram, FaBars, FaTimes } from 'react-icons/fa';
import { TbPencilHeart } from "react-icons/tb"; 
import NavItem from './nav-item'; 


const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Función para vista del celu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm font-['Lato']">
      <div className="bg-primary-100 py-2 text-sm border-b border-primary-200">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* En estos casos uso <a> porque no son navegación interna de la app,
              son los enlases de las redes sociales (externos a la app) */}
          <div className="flex space-x-4">
            <a href="#" className="text-primary-700 hover:text-[#DAA03D] transition-colors duration-200">Crear cuenta</a>
            <span className="text-primary-400">|</span>
            <a href="#" className="text-primary-700 hover:text-[#DAA03D] transition-colors duration-200">Iniciar sesión</a>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <NavItem href="/buscar" label={
              <>
                <FaSearch className="inline-block mr-1" />
                <span>Buscar</span>
              </>
            } />
            <NavItem href="/carrito" label={
              <>
                <FaShoppingCart className="inline-block mr-1" />
                <span>0 - $0.00</span>
              </>
            } />
            <span className="text-primary-400">|</span>
            <a href="#" className="text-primary-700 hover:text-[#DAA03D] transition-colors duration-200">
              <FaFacebookF />
            </a>
            <a href="#" className="text-primary-700 hover:text-[#DAA03D] transition-colors duration-200">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 flex items-center justify-between relative">
        <div className="flex items-center space-x-2">
          <TbPencilHeart className="text-[#3d160b] text-4xl" />
          <span className="text-[#3d160b] text-3xl font-bold font-['Source Code Pro']">DIABETVITA</span>
        </div>

        <div className="flex items-center space-x-4 md:hidden">
          <button onClick={toggleMobileMenu} className="text-primary-700 hover:text-[#DAA03D] focus:outline-none">
            {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
           <NavItem href="/buscar" label={<FaSearch className="text-xl" />} />
          <NavItem href="/carrito" label={<FaShoppingCart className="text-xl" />} />
        </div>
      </div>

      <div className="border-t border-primary-200 py-4">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex justify-center space-x-8 text-lg">
            <NavItem href="/" label="INICIO" />
            <div className="relative group">
              <NavItem href="/productos" label="PRODUCTOS" />
              <span className="ml-1 text-primary-800">&#9660;</span>
              <div className="absolute left-0 mt-2 w-48 bg-white border border-primary-200 rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible transition-opacity duration-300 invisible z-10">
                <NavItem href="/productos/monitores" label="Monitores de Glucosa" />
                <NavItem href="/productos/tiras" label="Tiras Reactivas" />
                <NavItem href="/productos/bombas" label="Bombas de Insulina" />
                <NavItem href="/productos/suplementos" label="Suplementos" />
              </div>
            </div>
            <NavItem href="/recetas" label="RECETAS" />
            <NavItem href="/contacto" label="CONTACTO" />
          </div>
          {isMobileMenuOpen && (
            <div className="md:hidden flex flex-col space-y-4 mt-4">
              <NavItem href="/" label="INICIO" />
              <div className="relative">
                <NavItem href="/productos" label="PRODUCTOS" />
                <span className="ml-1 text-primary-800">&#9660;</span>
                 <div className="flex flex-col text-center">
                  <NavItem href="/productos/monitores" label="Monitores de Glucosa" />
                  <NavItem href="/productos/tiras" label="Tiras Reactivas" />
                  <NavItem href="/productos/bombas" label="Bombas de Insulina" />
                  <NavItem href="/productos/suplementos" label="Suplementos" />
                </div>
              </div>
              <NavItem href="/recetas" label="RECETAS" />
              <NavItem href="/contacto" label="CONTACTO" />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
