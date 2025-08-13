import { IProduct } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function getProductDB(): Promise<IProduct[]> {
    try {
        const response =  await fetch (`${APIURL}/products`, {
            next: {revalidate: 360}
        }) 
        const products: IProduct[] = await response.json();
        return products;
    }catch (error: any) {
            throw new Error (error)
        }
    }

    export async function getProductByID(id: string): Promise<IProduct> {
    try {
       const reponse = await getProductDB();
       const productFiltered = reponse.find((product: IProduct) => product.id.toString() === id);
       if (!productFiltered) throw new Error("Product not found");
         return productFiltered;
    } catch (error: any) {
            throw new Error (error)
        }
    }

    export async function getProductsByCategoryId(categoryId?: number): Promise<IProduct[]> {
  const allProducts = await getProductDB();
  if (!categoryId) return allProducts;
  return allProducts.filter((p) => p.categoryId === categoryId);
}
    