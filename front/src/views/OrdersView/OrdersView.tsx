"use client";

import { useAuth } from "@/context/AuthContext";
import { getOrders } from "@/services/ordersServices";
import { IOrder } from "@/types";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react"; // ícono de estrella

const OrdersView = () => {
  const { userData } = useAuth();
  const [orders, setOrders] = useState<IOrder[]>([]);

  const handleGetOrders = async () => {
    if (userData?.token) {
      const response = await getOrders(userData?.token);
      setOrders(response);
    }
  };

  useEffect(() => {
    handleGetOrders();
  }, [userData]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 text-center flex-1">
          Mis Órdenes
        </h1>
        <Link
          href="/dashboard"
          className="bg-neutral-800 text-white px-5 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          Ir al Perfil
        </Link>
      </div>

      {/* Mensaje de usuario premium */}
      {/* {orders.length > 3 && (
        <div className="flex items-center justify-center mb-6 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg shadow-md">
          <Star className="w-5 h-5 mr-2 text-yellow-500" />
          <span className="font-semibold">USUARIO PREMIUM</span>
        </div>
      )} */}

      {orders.length ? (
        <div className="grid gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-neutral-800 shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                <p className="text-lg font-semibold text-gray-200">
                  Orden #{order.id}
                </p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === "approved"
                      ? "bg-primary text-yellow-700"
                      : order.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "pending"
                      ? "bg-yellow-300 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-sm text-neutral-200 mb-4">
                Fecha: {new Date(order.date).toLocaleDateString()}{" "}
                {new Date(order.date).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-yellow-500 mb-2">Productos:</p>
                <ul className="space-y-2">
                  {order.products.map((product) => (
                    <li
                      key={product.id}
                      className="flex justify-between items-center"
                    >
                      <span className="text-yellow-600">{product.name}</span>
                      <span className="text-gray-300 font-bold">
                        ${product.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
          <p className="text-gray-900 text-lg">No tienes órdenes todavía</p>
        </div>
      )}
    </div>
  );
};

export default OrdersView;
