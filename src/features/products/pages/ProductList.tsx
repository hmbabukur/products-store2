import { useContext, useState } from 'react';
import { CartContext } from '../../../contexts/CartContext';
import ProductCard from '../components/ProductsCard';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import TextInput from '../../../components/TextInput';

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

async function fetchProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  return data.products;
} 

async function createProduct(newProduct: Omit<Product, "id">): Promise<Product> {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });
  
  return res.json();
}

function ProductList() {
  const queryClient = useQueryClient();

  const { data: products, isLoading, isError, error } = useQuery<Product[]>({
    queryKey: ["products"], 
    queryFn: fetchProducts,
  });

  const { addToCart } = useContext(CartContext)!;

  const { mutate: addProduct, isPending } = useMutation({
    mutationFn: createProduct,
    onSuccess: (created) => {
      queryClient.setQueryData<Product[]>(["products"], (old) =>
        old ? [created, ...old] : [created]
      );
      alert("Product created!");
    }
  }) 

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [thumbnail, setThumbnail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({ title, price, thumbnail });
    setTitle("");
    setPrice(0);
    setThumbnail("");
  };

  if (isLoading) {
    return <p className='text-center text-xl mt-10'>Loading Products...</p>;
  }

  if (isError) {
    return <p className='text-center text-xl mt-10 text-red-500'>Error message: {error.message}</p>
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex md:flex-row gap-4 max-w-md justify-center mx-auto mt-5"
      >
        <TextInput
          className="px-4 py-2 border-gray-400 border-2 rounded-lg focus:outline-none focus:border-green-500"
          value={title}
          setValue={setTitle}
          placeholder="Product Title"
          type='text'
        />

        <TextInput
          value={price}
          setValue={setPrice}
          type="number"
          placeholder="Price"
          className="px-4 py-2 border-gray-400 border-2 rounded-lg focus:outline-none focus:border-green-500"
        />

        <TextInput
          value={thumbnail}
          setValue={setThumbnail}
          type="text"
          placeholder="Thumbnail URL"
          className="px-4 py-2 border-gray-400 border-2 rounded-lg focus:outline-none focus:border-green-500"
        />
        
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          disabled={isPending}
        >
          {isPending ? "Adding..." : "Add Product"}
        </button>
      </form>


      <div className="grid lg:grid-cols-5 gap-8 py-6 px-14 md:px-10 w-full max-w-screen overflow-x-hidden">
        {products?.map((product: Product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
