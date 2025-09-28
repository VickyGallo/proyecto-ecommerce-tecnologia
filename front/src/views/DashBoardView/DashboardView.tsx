'use client'

import { useAuth } from "@/context/AuthContext"
import Link from "next/link";


const DashboardView = () => {
  const { userData } = useAuth(); 

  return (
    <div className="min-h-screen  text-white flex items-center justify-center px-4">
      <div className="bg-neutral-800 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md w-full border border-neutral-700">
        <h1 className="text-2xl font-bold text-yellow-500 mb-6">
          Bienvenido: <span className="text-white">{userData?.user.name}</span>
        </h1>

        <div className="space-y-4">
          <p className="text-gray-300">
            <span className="font-semibold text-yellow-500">📧 Email:</span> {userData?.user.email}
          </p>
          <p className="text-gray-300">
            <span className="font-semibold text-yellow-500">📍 Dirección:</span> {userData?.user.address}
          </p>

           <p className="text-gray-300">
            <span className="font-semibold text-yellow-500">📱 Telefono:</span> {userData?.user.phone}
          </p>
        </div>

        <Link href="/dashboard/orders" className="mt-6 flex justify-end">
          <button className="px-4 py-2 rounded-lg bg-yellow-500 text-neutral-900 font-semibold hover:bg-yellow-400 transition-colors">
            Ordenes 
          </button>
        </Link>
      </div>
    </div>
  )
}

export default DashboardView
