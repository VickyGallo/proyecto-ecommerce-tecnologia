"use client";

import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/services/ordersServices";
import { IProduct } from "@/types";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const CartView = () => {
  const { userData } = useAuth();
  const [cart, setCart] = useState<IProduct[]>([]);
  const [totalCart, setTotalCart] = useState<number>(0);

  // Recalcular total
  const calculateTotal = (products: IProduct[]) => {
    const total = products.reduce((acc, product) => acc + product.price, 0);
    setTotalCart(total);
  };

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (storedCart) {
      setCart(storedCart);
      calculateTotal(storedCart);
    }
  }, []);

  const handleCheckout = async () => {
    if (userData?.token) {
      const idProducts = cart.map((product) => product.id);
      await createOrder(userData.token, idProducts);

      localStorage.setItem("cart", "[]");
      setCart([]);
      setTotalCart(0);
    }
  };

  const handleDelete = (id: number) => {
    const storedCart: IProduct[] = JSON.parse(localStorage.getItem("cart") || "[]");
    const filteredCart = storedCart.filter((product) => product.id !== id);

    localStorage.setItem("cart", JSON.stringify(filteredCart));
    setCart(filteredCart);
    calculateTotal(filteredCart);
  };

  const handleClearCart = () => {
    localStorage.setItem("cart", "[]");
    setCart([]);
    setTotalCart(0);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-yellow-800 mb-6">Tu Carrito</h1>

       {/* Mensaje de usuario premium */}
      {/* {cart.length > 3 && (
        <div className="flex items-center justify-center mb-6 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg shadow-md">
          <Star className="w-5 h-5 mr-2 text-yellow-500" />
          <span className="font-semibold">USUARIO PREMIUM</span>
        </div>
      )} */}

      {cart.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-neutral-200 shadow-md rounded-xl p-4 flex flex-col justify-between border border-gray-300 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4">
    {product.image && (
      <img
        src={product.image}
        alt={product.name}
        className="w-16 h-16 object-cover rounded-md border"
      />
    )}
    <div>
      <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
      <p className="text-primary font-bold mt-1">${product.price}</p>
    </div>
  </div>
              <button
                onClick={() => handleDelete(product.id)}
                className="mt-4 flex items-center gap-2 text-yellow-900 hover:text-red-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 7h16" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                  <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
                </svg>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 font-semibold ">
          <p className="text-gray-900 text-lg">No tienes productos en el carrito</p>
        </div>
      )}

      {cart.length > 0 && (
        <div className="mt-8 bg-white shadow-lg rounded-xl p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <p className="text-xl font-semibold text-gray-800">
              Total: <span className="text-primary font-bold">${totalCart}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
  <button
    onClick={handleCheckout}
    className="bg-neutral-600 text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
  >
    Confirmar Compra
  </button>
  <button
    onClick={handleClearCart}
    className="bg-neutral-800 text-neutral-400 px-6 py-2 rounded-lg hover:bg-red-900 transition-colors"
  >
    Vaciar Carrito
  </button>
  <Link
    href="/"
    className="bg-yellow-800 text-neutral-900 px-6 py-2 rounded-lg hover:bg-yellow-500 transition-colors"
  >
    Seguir Comprando
  </Link>
</div>

        </div>
      )}
    </div>
  );
};

export default CartView;
