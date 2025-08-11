"use client";

import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/services/ordersServices";
import { IProduct } from "@/types";
import { useEffect, useState } from "react";

const CartView = () => {
    const {userData} = useAuth();
  const [cart, setCart] = useState<IProduct[]>([]);
  const [totalCart, setTotalCart] = useState<number>(0);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    if (storedCart) {      
        let totalPrice = 0;
      storedCart.map((product: IProduct) => {
        totalPrice = totalPrice + product.price;
      });
      setTotalCart(totalPrice);
      setCart(storedCart);
    }
  }, [])

  const handleCheckout = async () => {
if (userData?.token) {
    const idProducts = cart.map((products) => products.id)
    await createOrder(userData?.token, idProducts);
    localStorage.setItem("cart", "[]")
    setCart([])
    setTotalCart(0)
}
  }
  return (
    <div>
      <div>
        {cart.length ? (
          cart.map((product) => {
            return (
              <div key={product.id}>
                <p>{product.name}</p>
                <p>{product.price}</p>
              </div>
            )
          })
        ) : (
          <div>No tienes productos en el carrito</div>
        )}
      </div>
      <div>
        <p>Total: ${totalCart}</p>
        <button onClick={handleCheckout}>Confirmar Compra</button>
      </div>
    </div>
  );
};

export default CartView;
