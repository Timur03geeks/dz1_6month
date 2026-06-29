import { useLoaderData } from "react-router-dom";

const ProductDetailPage = () => {
  const product = useLoaderData();

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 grid md:grid-cols-2 gap-10">
      <img
        src={product.images[0]}
        alt={product.title}
        className="rounded-lg"
      />

      <div>
        <h1 className="text-4xl font-bold">
          {product.title}
        </h1>

        <p className="mt-6 text-gray-600">
          {product.description}
        </p>

        <p className="text-3xl text-blue-600 font-bold mt-6">
          ${product.price}
        </p>
      </div>
    </div>
  );
}

export default ProductDetailPage;