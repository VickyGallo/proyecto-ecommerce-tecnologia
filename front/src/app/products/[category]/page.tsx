import { categories } from "@/data/categories";
import { getProductsByCategoryId } from "@/services/productService";
import Link from "next/link";

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const categoryId = parseInt(params.category, 10);
  const categoryData = categories.find(c => c.id === categoryId);
  const products = await getProductsByCategoryId(categoryId);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        {categoryData?.name || "Categoría"}
      </h1>

      {/* Filtros */}
      <div className="flex flex-wrap gap-4 mb-6">
        {categories.map(cat => (
          <Link
            key={cat.id}
            href={`/products/${cat.id}`}
            className={`px-4 py-2 rounded-lg border transition ${
              categoryId === cat.id
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </Link>
        ))}
        <Link href="/products" className="px-4 py-2 rounded-lg border bg-white text-gray-700 hover:bg-gray-100">
          Todos
        </Link>
      </div>

      {/* Lista productos */}
      {products.length === 0 ? (
        <p className="text-gray-500">No hay productos para esta categoría.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(prod => (
            <div key={prod.id} className="border p-4 rounded-lg shadow-sm hover:shadow-md transition">
              <h2 className="font-semibold">{prod.name}</h2>
              <p className="text-sm text-gray-600">
                {categoryData?.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
