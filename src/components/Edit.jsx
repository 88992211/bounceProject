import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductContext } from '../Utils/Context';

const Edit = () => {
  const [products, setProducts] = useContext(ProductContext);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const foundProduct = products.find(p => p.id.toString() === id);
    if (foundProduct) {
      setFormData(foundProduct);
    }
  }, [id, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedProducts = products.map(p => 
      p.id.toString() === id ? { ...formData, id: p.id } : p
    );
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-gray-100 px-4 py-6">
      <div className="w-full max-w-md sm:max-w-xl bg-white p-6 sm:p-8 rounded-xl shadow-md">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Edit Product</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-3 text-base border border-gray-300 rounded-xl bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            type="number"
            className="w-full p-3 text-base border border-gray-300 rounded-xl bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full p-3 text-base border border-gray-300 rounded-xl bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full p-3 text-base border border-gray-300 rounded-xl bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            rows="4"
            className="w-full p-3 text-base border border-gray-300 rounded-xl bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
          
          <button
            type="submit"
            className="w-full py-3 text-base font-semibold bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Edit;
