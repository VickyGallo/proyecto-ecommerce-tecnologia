import Link from 'next/link';
import React from 'react';

interface NavItemProps {
  href: string; // La URL a la que el enlace apunta
  label: string | React.ReactNode;
}

const NavItem: React.FC<NavItemProps> = ({ href, label }) => {
  return (
    <Link href={href} className="text-primary-800 hover:text-[#DAA03D] transition-colors duration-200 font-['Lato']">
      {label}
    </Link>
  );
};

export default NavItem;