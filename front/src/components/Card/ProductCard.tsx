import { ICardProps } from "./types";

export const ProductCard: React.FC<ICardProps> = ({ name, price, image, stock }) => {
  
  return (
    <div className="flex flex-col items-center justify-between p-4 rounded-2xl bg-neutral-800 border border-neutral-800 shadow-lg hover:shadow-yellow-500/20 hover:scale-105 transition-transform duration-300 w-full max-w-[300px]">


      {/* Imagen */}
      <img
        className="h-40 w-auto object-contain mb-4"
        src={image}
        alt={`Imagen de ${name}`}
      />

      {/* Nombre */}
      <h1 className="text-lg font-semibold text-white text-center mb-2">
        {name}
      </h1>

      {/* Precio */}
      <p className="text-yellow-500 font-bold text-lg mb-4">
        ${price}
      </p>

       <p className="text-yellow-500 font-bold text-lg mb-4">
        Stock: {stock}
      </p>

      {/* Botón */}
      <button className="w-full bg-yellow-500 text-neutral-900 font-semibold py-2 rounded-lg hover:bg-yellow-400 transition-colors">
        Detalle de Producto
      </button>
      
    </div>
  );
};

export default ProductCard;
