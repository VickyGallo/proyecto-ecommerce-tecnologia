import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      <div className="w-48 mb-6 animate-pulse">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          fill="none"
          className="w-full h-full"
        >
          <rect width="200" height="200" rx="20" fill="#111827" />
          <circle cx="100" cy="80" r="30" fill="#1F2937" stroke="#60A5FA" strokeWidth="4" />
          <circle cx="88" cy="75" r="5" fill="#60A5FA" />
          <circle cx="112" cy="75" r="5" fill="#60A5FA" />
          <rect x="85" y="95" width="30" height="6" rx="3" fill="#60A5FA" />
          <rect x="70" y="130" width="60" height="10" rx="5" fill="#1F2937" stroke="#60A5FA" strokeWidth="2" />
          <line x1="100" y1="40" x2="100" y2="20" stroke="#60A5FA" strokeWidth="3" />
          <circle cx="100" cy="20" r="5" fill="#60A5FA" />
        </svg>
      </div>

      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Sistema fuera de órbita</h2>
      <p className="text-gray-500 mb-6">
        Este módulo no existe... pero podés volver a la base.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">

        <Link
          href="/page"
          className="border border-black text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition"
        >
          Volver al Home
        </Link>
      </div>
    </div>
  );
}




// import Link from 'next/link';

// export default function NotFound() {
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
//       {/* Ilustración de robot perdido */}
//       <div className="w-60 mb-6 animate-pulse">
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           viewBox="0 0 260 260"
//           fill="none"
//           className="w-full h-full"
//         >
//           <circle cx="130" cy="130" r="130" fill="#E5E7EB" />
//           <rect x="80" y="90" width="100" height="80" rx="12" fill="#9CA3AF" />
//           <circle cx="100" cy="125" r="8" fill="white" />
//           <circle cx="160" cy="125" r="8" fill="white" />
//           <rect x="110" y="145" width="40" height="6" rx="3" fill="white" />
//           <line x1="90" y1="70" x2="110" y2="90" stroke="#6B7280" strokeWidth="4" />
//           <line x1="170" y1="70" x2="150" y2="90" stroke="#6B7280" strokeWidth="4" />
//           <circle cx="90" cy="70" r="6" fill="#6B7280" />
//           <circle cx="170" cy="70" r="6" fill="#6B7280" />
//         </svg>
//       </div>

//       <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
//       <h2 className="text-2xl font-semibold text-gray-700 mb-2">¡Ups! Esta página no existe</h2>
//       <p className="text-gray-500 mb-6">
//         El robot no pudo encontrar lo que buscabas...
//       </p>

//       <div className="flex flex-col sm:flex-row gap-4">

//         <Link
//           href="/page"
//           className="border border-black text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition"
//         >
//            Volver al Home
//         </Link>
//       </div>
//     </div>
//   );
// }
