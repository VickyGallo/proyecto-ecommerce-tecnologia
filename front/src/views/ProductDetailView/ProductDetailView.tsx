'use client'

import { useAuth } from '@/context/AuthContext'
import { IProduct } from '@/types'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Link from "next/link";


const ProductDetailView: React.FC<IProduct> = ({id, name, description, price, image, stock, categoryId}) => {
  const router = useRouter()
  const [productExist, setProductExist] = useState();
  const {userData} = useAuth();

   
const handleAddToCart = () => {
  if(!userData?.token) {
    alert("Debes estar logueado para agregar productos")

   }else {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
const productExist = cart.some((item: any) => {
  if(item.id === id) return true
  return false;
})
//****funcion de agregar al carrito */
if(productExist) {
  setProductExist(productExist)
  alert("Ya existe este producto en tu carrito")
} else {
  cart.push({
    id, 
    name, 
    description, 
    price, 
    image, 
    stock, 
    categoryId
  })

  
  localStorage.setItem("cart", JSON.stringify(cart))
  router.push("/cart")
  alert("Producto agregado")
}

  }

}

  return (
    <div>
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6 flex flex-col items-center space-y-4">
       
        <h1 className="text-4xl font-extrabold text-neutral-600 mb-2 flex items-center gap-2">
          <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {name}
        </h1>
        <img
          src={image}
          alt={name}
          className="w-64 h-64 object-cover rounded-lg shadow-sm border"
        />
        <p className="text-neutral-700 text-lg text-center">{description}</p>
        <div className="flex justify-between w-full mt-2">
          <span className="text-xl font-semibold text-yellow-600">Price: ${price}</span>
          <span className={`text-sm font-medium ${stock > 0 ? 'text-neutral-800' : 'text-red-500'}`}>
        Stock: {stock}
          </span>
        </div>


       { stock <= 10 && (
        <span className=''>ULTIMAS UNIDADES</span>
       )}

        <button disabled={productExist || stock <= 10 }
          onClick={handleAddToCart}
          className="mt-4 w-full bg-neutral-600 hover:bg-neutral-700 text-yellow font-bold py-2 px-4 rounded transition-colors"
        >
       {stock <= 10 ? ("Sin Stock") : ("Agregar al carrito 🛒")}
        </button>
       
         <Link
    href="/"
    className="bg-yellow-800 text-neutral-900 px-6 py-2 rounded-lg hover:bg-yellow-500 transition-colors"
  >
    Seguir Comprando
  </Link>
      </div>

    </div>
  )
}

export default ProductDetailView