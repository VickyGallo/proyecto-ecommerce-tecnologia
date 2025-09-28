import React from 'react';
import Image from 'next/image';
import Link from 'next/link';   
interface ImageHeroItem {
  src: string;
  alt: string;
  title: string;
  href: string;
}

interface ImageHeroProps {
  images: ImageHeroItem[];
}

const ImageHero: React.FC<ImageHeroProps> = ({ images }) => {
  return (
    <div className="w-full py-8 px-4 md:px-8 lg:px-12">
      <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
        {images.map((image, index) => (
          <Link
            key={index}
            href={image.href}
            className="relative flex-1 min-w-[280px] max-w-full md:max-w-[33%] h-64 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105"
          >
            <Image
              src={image.src}
              alt={image.alt}
              layout="fill"
              objectFit="cover"
              quality={80}
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <h2 className="text-white text-2xl font-bold text-center drop-shadow-md">
                {image.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ImageHero;
