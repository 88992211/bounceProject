/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Nav from './Nav';
import { ProductContext } from '../Utils/Context';
import Loading from './Loading';

const Home = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();
  const category = decodeURI(search.split('=')[1] || '');
  const [filteredProducts, setFilteredProducts] = useState(null);

  useEffect(() => {
    if (!filteredProducts || category === 'undefined') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  }, [category, products]);

  const displayProducts = category.length > 0 ? filteredProducts : products;

  return displayProducts ? (
    <>
      <Nav />
      <main className="w-full min-h-screen bg-zinc-100 p-4 sm:p-6 flex flex-wrap justify-center gap-6 mt-4 sm:mt-10">
        {displayProducts.map((item, idx) => (
          <Link
            key={idx}
            to={`/details/${item.id}`}
            className="w-full sm:w-64 bg-white shadow-md rounded-xl p-4 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-xl"
          >
            <div className="h-48 w-full flex justify-center items-center overflow-hidden rounded-md">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="text-center mt-3 text-gray-800 text-base sm:text-lg font-semibold line-clamp-2">
              {item.title}
            </h1>
          </Link>
        ))}
      </main>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
