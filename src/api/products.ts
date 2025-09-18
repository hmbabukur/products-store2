
export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}


export async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate delay
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  return data.products;
}


export async function createProduct(newProduct: Omit<Product, "id">): Promise<Product> {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });
  return res.json();
}
