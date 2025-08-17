"use client";

import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaHref: string;
}

export default function Hero({ title, subtitle, ctaHref }: HeroProps) {
  return (
   <section className="relative bg-gradient-to-r from-neutral-900 to-yellow-600 text-neutral-200 py-20 mt-8">

      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          {title}
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-2xl mb-8 opacity-90">
          {subtitle}
        </p>

        {/* Botón */}
        <Link
          href={ctaHref}
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-neutral-600 font-bold py-3 px-6 rounded-xl shadow-lg transition"
        >
          Unite para concernos
        </Link>
      </div>
    </section>
  );
}
