import { IProduct } from "@/types";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function getProductDB(): Promise<IProduct[]> {
 try {
	const response = await fetch(`${APIURL}/products`, {
next: {revalidate:360}
})
const products: IProduct[] = await response.json();
return products;
} catch (error: any) {
throw new Error(error)
}}

export async function getProductByID(id: string): Promise<IProduct> {
try {
const response = await getProductDB();
const productFiltered = response.find((product) => product.id.toString() === id)
if(!productFiltered) throw new Error("Producto no encontrado")
return productFiltered;
} catch (error: any) {
throw new Error(error)
}
}

export async function getProductByCategoryOrName(categoryIdOrName: string) {
try {
const response = await getProductDB();

const cleanQuery = decodeURIComponent (categoryIdOrName)
.replace(/[^a-zA-Z0-9\s]/g, '')
.trim();

let productFiltered = response.filter((product) => product.categoryId.toString() === categoryIdOrName)

if(!productFiltered.length) {
	productFiltered  = response.filter((product) => product.name.toLocaleLowerCase().includes(categoryIdOrName.toLocaleLowerCase()))

	if(!productFiltered.length) {
		productFiltered = []
	}
}

return productFiltered

} catch (error: any) {
throw new Error(error)
}
}