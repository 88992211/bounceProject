import React from 'react';
import { nanoid } from 'nanoid';
import { ProductContext } from '../Utils/Context';
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const [title, settitle] = React.useState('');
  const [image, setimage] = React.useState('');
  const [category, setcategory] = React.useState('');
  const [description, setdescription] = React.useState('');
  const [price, setprice] = React.useState('');
  const [products, setproducts] = React.useContext(ProductContext);
  const navigate = useNavigate();

  const AddProduct = (e) => {
    e.preventDefault();

    if (!title.trim() || !image.trim() || !category.trim() || !description.trim() || !price.trim()) {
      alert('Please fill all the fields');
      return;
    }

    const Product = {
      id: nanoid(),
      title,
      image,
      category,
      description,
      price,
    };

    setproducts([...products, Product]);
    localStorage.setItem('products', JSON.stringify([...products, Product]));
    navigate('/');

    settitle('');
    setimage('');
    setcategory('');
    setdescription('');
    setprice('');
  };

  return (
    <div className="p-5 w-full min-h-screen flex justify-center items-center bg-gray-50">
      <form
        onSubmit={AddProduct}
        className="flex flex-col gap-5 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl bg-white p-6 sm:p-8 rounded-xl shadow-md"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-center">Add New Product</h1>
        
        <input
          type="text"
          placeholder="Title"
          className="border rounded-xl p-3 w-full bg-zinc-100 text-base sm:text-lg"
          onChange={(e) => settitle(e.target.value)}
          value={title}
        />
        <input
          type="text"
          placeholder="Category"
          className="border rounded-xl p-3 w-full bg-zinc-100 text-base sm:text-lg"
          onChange={(e) => setcategory(e.target.value)}
          value={category}
        />
        <input
          type="number"
          placeholder="Price"
          className="border rounded-xl p-3 w-full bg-zinc-100 text-base sm:text-lg"
          onChange={(e) => setprice(e.target.value)}
          value={price}
        />
        <input
          type="url"
          placeholder="Image URL"
          className="border rounded-xl p-3 w-full bg-zinc-100 text-base sm:text-lg"
          onChange={(e) => setimage(e.target.value)}
          value={image}
        />
        <textarea
          rows={4}
          placeholder="Description"
          className="border rounded-xl p-3 w-full bg-zinc-100 text-base sm:text-lg"
          onChange={(e) => setdescription(e.target.value)}
          value={description}
        />
        <button
          type="submit"
          className="w-full py-3 text-base sm:text-lg font-semibold bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default Create;
