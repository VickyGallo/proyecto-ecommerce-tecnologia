// 'use client'

import CardList from "@/components/CardList/CardList";
import Hero from "@/components/Hero/Hero";

export default function Home() {
  return (
    <>
      {/* Sección Hero */}
      <Hero 
        title="Bienvenido a Tech Ecommerce"
        subtitle="Productos de ultima generacion"
        ctaHref="/register"
      />

      {/* Sección principal con productos */}
      <main className="px-4 md:px-6">
        <CardList />
      </main>
    </>
  );
}
