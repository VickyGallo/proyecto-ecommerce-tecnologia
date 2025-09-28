// src/helpers/products.ts
export interface IProduct {
  id: string; // ID único para cada producto, usado como key en React
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  // categoryId ha sido eliminado para evitar duplicación y posibles inconsistencias con el backend
}

export const products: IProduct[] = [
  {
    "id": "prod-001",
    "name": "Galletas de Arroz Integral Sin Azúcar",
    "description": "Galletas crujientes de arroz integral, sin azúcar añadido, ideales para desayunos o meriendas. Apto para diabéticos.",
    "price": 1200,
    "stock": 50,
    "image": "https://placehold.co/300x300/FFD700/000000?text=Galletas",
  },
  {
    "id": "prod-002",
    "name": "Stevia Natural en Sobres",
    "description": "Endulzante natural a base de stevia, cero calorías y apto para diabéticos. Paquete con 50 sobres.",
    "price": 1800,
    "stock": 30,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/Stevia-Natural-Sobres.jpg?updatedAt=1751519351658",
  },
  {
    "id": "prod-003",
    "name": "Harina de Almendras",
    "description": "Harina baja en carbohidratos, ideal para repostería diabética. Envase de 500g.",
    "price": 3500,
    "stock": 25,
    "image": "https://placehold.co/300x300/87CEEB/000000?text=Harina",
  },
  {
    "id": "prod-004",
    "name": "Barra de Chocolate Amargo 85% Cacao",
    "description": "Chocolate amargo sin azúcar añadido, con alto contenido de cacao. Tableta de 100g.",
    "price": 2500,
    "stock": 40,
    "image": "https://placehold.co/300x300/FF6347/FFFFFF?text=Chocolate",
  },
  {
    "id": "prod-005",
    "name": "Mermelada de Frutos Rojos Sin Azúcar",
    "description": "Mermelada elaborada con edulcorantes naturales, sin azúcar. Frasco de 250g.",
    "price": 2200,
    "stock": 35,
    "image": "https://placehold.co/300x300/DA70D6/FFFFFF?text=Mermelada",
  },
  {
    "id": "prod-006",
    "name": "Pan Integral Sin Gluten",
    "description": "Pan especial para diabéticos, bajo índice glucémico y sin gluten. Paquete de 400g.",
    "price": 2800,
    "stock": 20,
    "image": "https://placehold.co/300x300/FFA07A/000000?text=Pan",
  },
  {
    "id": "prod-007",
    "name": "Suplemento de Cromo Picolinato",
    "description": "Complemento nutricional que ayuda al metabolismo de la glucosa. Frasco con 60 comprimidos.",
    "price": 4200,
    "stock": 15,
    "image": "https://placehold.co/300x300/F0E68C/000000?text=Cromo",
  },
  {
    "id": "prod-008",
    "name": "Leche de Almendras Sin Azúcar",
    "description": "Bebida vegetal de almendras, sin azúcar añadido. Envase de 1 litro.",
    "price": 3200,
    "stock": 30,
    "image": "https://placehold.co/300x300/ADD8E6/000000?text=Leche",
  },
  {
    "id": "prod-009",
    "name": "Yogur Griego Natural Sin Azúcar",
    "description": "Yogur griego alto en proteínas, sin azúcar. Pote de 200g.",
    "price": 1500,
    "stock": 45,
    "image": "https://placehold.co/300x300/90EE90/000000?text=Yogur",
  },
  {
    "id": "prod-010",
    "name": "Mix de Frutos Secos Sin Sal",
    "description": "Mezcla de nueces, almendras y castañas, sin sal añadida. Bolsa de 200g.",
    "price": 3800,
    "stock": 25,
    "image": "https://placehold.co/300x300/DDA0DD/000000?text=Frutos+Secos",
  },
  {
    "id": "prod-011",
    "name": "Cereal Integral Sin Azúcar",
    "description": "Cereal de desayuno alto en fibra, sin azúcar añadido. Paquete de 500g.",
    "price": 2900,
    "stock": 30,
    "image": "https://placehold.co/300x300/FFB6C1/000000?text=Cereal",
  },
  {
    "id": "prod-012",
    "name": "Pasta de Maní Sin Azúcar",
    "description": "Crema de maní 100% natural, sin azúcar ni aditivos. Frasco de 250g.",
    "price": 3400,
    "stock": 20,
    "image": "https://placehold.co/300x300/F4A460/000000?text=Pasta+Mani",
  },
  {
    "id": "prod-013",
    "name": "Suplemento de Canela",
    "description": "Cápsulas de canela que ayudan a regular los niveles de glucosa. Frasco con 60 cápsulas.",
    "price": 4100,
    "stock": 18,
    "image": "https://placehold.co/300x300/CD5C5C/FFFFFF?text=Canela",
  },
  {
    "id": "prod-014",
    "name": "Agua Saborizada Sin Azúcar",
    "description": "Bebida refrescante con sabores naturales, sin azúcar ni calorías. Pack de 6 botellas de 500ml.",
    "price": 2700,
    "stock": 40,
    "image": "https://placehold.co/300x300/87CEFA/000000?text=Agua+Saborizada",
  },
  {
    "id": "prod-015",
    "name": "Gelatina Light Sin Azúcar",
    "description": "Gelatina con edulcorantes naturales, sabor a frutilla. Caja con 4 sobres.",
    "price": 1900,
    "stock": 50,
    "image": "https://placehold.co/300x300/FFC0CB/000000?text=Gelatina",
  },
];
