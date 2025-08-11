// src/components/Footer.tsx
import { FaFacebookF, FaInstagram, FaTwitter, FaArrowUp } from 'react-icons/fa';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-zinc-900 to-zinc-800 text-white w-full py-6 px-4 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo + Nombre */}
        <Link href="/" className="flex items-center gap-2 hover:text-yellow-500 transition-colors duration-300">
          <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z" />
          </svg>
          <span className="text-lg font-semibold">TECH Ecommerce</span>
        </Link>

        {/* Navegación */}
        <nav className="flex gap-4 text-sm md:text-base">
          <Link href="/" className="hover:text-yellow-500 transition-colors">Inicio</Link>
          <Link href="/about" className="hover:text-yellow-500 transition-colors">Nosotros</Link>
          <Link href="/contact" className="hover:text-yellow-500 transition-colors">Contacto</Link>
          <Link href="/privacy" className="hover:text-yellow-500 transition-colors">Privacidad</Link>
        </nav>

        {/* Redes sociales */}
        <div className="flex items-center gap-4 text-xl">
          <a href="https://facebook.com" target="_blank" className="hover:text-yellow-500 transition-colors"><FaFacebookF /></a>
          <a href="https://instagram.com" target="_blank" className="hover:text-yellow-500 transition-colors"><FaInstagram /></a>
          <a href="https://twitter.com" target="_blank" className="hover:text-yellow-500 transition-colors"><FaTwitter /></a>
          <a href="#top" className="hover:text-yellow-500 transition-colors"><FaArrowUp /></a>
        </div>
      </div>

      {/* <div className="mt-6 text-center text-sm text-gray-400">
        © 2025 TECH Ecommerce. Todos los derechos reservados.
      </div> */}
    </footer>
  );
};

export default Footer;
