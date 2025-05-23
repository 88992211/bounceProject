import React, { useContext } from 'react';
import { ProductContext } from '../Utils/Context';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [products] = useContext(ProductContext);

  const distinctCategories = products?.reduce((acc, curr) => {
    if (!acc.includes(curr.category)) acc.push(curr.category);
    return acc;
  }, []);

  const randomColor = () => {
    const r = Math.floor(200 + Math.random() * 55);
    const g = Math.floor(200 + Math.random() * 55);
    const b = Math.floor(200 + Math.random() * 55);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <nav className="w-full md:w-[15%] bg-zinc-300 p-4 md:min-h-screen flex md:flex-col items-start gap-4 md:gap-0">
      <Link
        to="/create"
        className="w-full bg-zinc-400 text-center border-2 rounded-xl p-3 shadow-md font-semibold text-lg hover:bg-zinc-500 transition active:scale-95"
      >
        Add New Product
      </Link>

      <hr className="my-2 w-full" />

      <h1 className="text-lg font-medium">Category Filter</h1>
      <div className="w-full">
        {distinctCategories?.map((item, idx) => (
          <div key={idx} className="py-2 pl-1 text-base">
            <Link to={`/?id=${item}`} className="flex items-center hover:underline">
              <span
                className="rounded-full h-4 w-4 mr-2"
                style={{ backgroundColor: randomColor() }}
              ></span>
              {item}
            </Link>
          </div>
        ))}
      </div>

      <hr className="my-2 w-full" />

      <Link to="/" className="w-full flex justify-center mt-2">
        <button className="bg-red-400 py-2 px-6 rounded-lg text-white font-medium hover:bg-red-600 transition">
          HOME
        </button>
      </Link>
    </nav>
  );
};

export default Nav;
