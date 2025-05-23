// Details.js
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductContext } from '../Utils/Context';
import Loading from './Loading';

const Details = () => {
  const [products, setProducts] = useContext(ProductContext);
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigation = useNavigate();

  useEffect(() => {
    if (products && id) {
      const found = products.find((p) => p.id.toString() === id);
      setProduct(found);
    }
  }, [products, id]);

  if (!product) return <Loading />;

  const handleEdit = () => {
    navigation(`/edit/${product.id}`);
  };

  const handleDelete = (id) => {
    const filteredProducts = products.filter((p) => p.id !== id);
    setProducts(filteredProducts); // ✅ Correct state setter
    localStorage.setItem('products', JSON.stringify(filteredProducts));
    navigation('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-gray-100 p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-4 sm:p-6 flex flex-col">
        <h1 className="text-center text-2xl sm:text-4xl font-bold text-gray-800 mb-4">{product.title}</h1>

        <div className="flex flex-col md:flex-row items-center gap-6 flex-grow">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 sm:w-80 sm:h-80 object-contain rounded-lg shadow-md"
          />

          <div className="text-center md:text-left flex-grow">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{product.title}</h2>
            {product.category && (
              <h3 className="mt-2 text-sm sm:text-base text-gray-500">Category: {product.category}</h3>
            )}
            <p className="text-lg sm:text-xl font-bold text-green-600 mt-2">Price: ${product.price}</p>
            {product.description && (
              <p className="mt-4 text-gray-700 text-sm sm:text-base max-w-lg mx-auto md:mx-0">
                {product.description}
              </p>
            )}

            <div className="mt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <button
                onClick={handleEdit}
                className="bg-yellow-400 text-white px-6 py-2 rounded-lg shadow-md hover:bg-yellow-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="bg-red-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
