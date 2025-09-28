import Link from 'next/link';
import React from 'react';

interface FooterItemProps {
  href: string;
  label: string | React.ReactNode;
}

const FooterItem: React.FC<FooterItemProps> = ({ href, label }) => {
  return (
    <Link href={href} className="text-'#fdf8ed'-800 hover:text-[#DAA03D] transition-colors duration-200 font-['Lato']">
      {label}
    </Link>
  );
};

export default FooterItem;