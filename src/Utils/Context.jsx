import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';


// eslint-disable-next-line react-refresh/only-export-components
export const ProductContext = createContext();

const Context = (props) => {
 const [products, setProducts] = useState(JSON.parse(localStorage.getItem('products'))
 ||null);


  const getproducts = async () => {
    try {
      const { data } = await axios('https://fakestoreapi.com/products');
      
      setProducts(data);
      
      console.log(data);
     
        console.log(products)
      
      
    } catch (error) {
      console.error(error);
    }
   
  };

  useEffect(() => {
    getproducts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ProductContext.Provider value={[products, setProducts]}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default Context;
