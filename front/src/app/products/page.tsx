import { categories } from "@/data/categories";
import { getProductDB } from "@/services/productService";
import Link from "next/link";

export default async function ProductsPage() {
  const products = await getProductDB();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Productos</h1>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4 mb-6">
        {categories.map(cat => (
          <Link
            key={cat.id}
            href={`/products/${cat.id}`}
            className="px-4 py-2 rounded-lg border bg-white text-gray-700 hover:bg-gray-100 transition"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Lista de productos */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(prod => (
          <div key={prod.id} className="border p-4 rounded-lg shadow-sm hover:shadow-md transition">
            <h2 className="font-semibold">{prod.name}</h2>
            <p className="text-sm text-gray-600">
              {categories.find(c => c.id === prod.categoryId)?.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
