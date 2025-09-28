// src/app/(views)/page.tsx
"use client"; // ¡Esta línea es crucial para componentes interactivos del lado del cliente!

import React from 'react';
import ProductCard from '../../components/cards/ProductCard'; // Importa el componente ProductCard
import { products, IProduct } from '../../../helpers/products'; // ¡Importa los productos y la interfaz desde tu helper!

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">Nuestros Productos</h1>
      <div className="flex flex-wrap justify-center">
        {/* Mapea sobre los productos importados */}
        {products.map((product: IProduct, index: number) => ( // Usamos 'index' como key ya que 'product.id' no está disponible
          // Importante: Usar el índice como key es una solución temporal cuando no hay un ID único.
          // Si el orden de la lista puede cambiar o se añaden/eliminan elementos en el medio,
          // esto puede llevar a problemas de rendimiento o errores de renderizado en React.
          // La mejor práctica es siempre tener un ID único y estable para cada elemento.
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
