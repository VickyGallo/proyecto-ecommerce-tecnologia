// src/components/cards/ProductCard.tsx
import React from 'react';

// Definición de un tipo Product básico.
// Idealmente, esto debería importarse desde src/types/index.ts
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

// Props para el componente ProductCard
interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    // Contenedor principal de la tarjeta con clases de Tailwind CSS
    <div className="bg-white rounded-lg shadow-xl p-6 m-4 w-72 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      {/* Imagen del producto */}
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-48 h-48 object-cover rounded-md mb-4"
        // Fallback de imagen en caso de error de carga
        onError={(e) => {
          e.currentTarget.src = "https://placehold.co/192x192/E2E8F0/1A202C?text=No+Image";
        }}
      />
      {/* Nombre del producto */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
      {/* Descripción del producto */}
      <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>
      {/* Precio del producto */}
      <div className="text-2xl font-bold text-indigo-600 mb-4">${product.price.toFixed(2)}</div>
      {/* Botón para añadir al carrito */}
      <button className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:-translate-y-1">
        Añadir al carrito
      </button>
    </div>
  );
};

export default ProductCard;
