import { Link, Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Home from "./components/Home";
import Details from "./components/Details";
import Create from "./components/Create";
import Edit from "./components/Edit";
const App = () => {
  const { search, pathname } = useLocation();
// console.log(pathname, search);

    
  return (
    <div className="h-100% w-min-screen flex ">
      {(pathname !== "/" || search.length>0)&& (
  <Link to="/">
    <button className="text-red-500 absolute top-0 left-50 py-2 px-1 rounded mt-3 ml-10">
      HOME
    </button>
  </Link>
)}

     
     <Routes>
       <Route exact path="/" element={<Home />} />
       <Route path="/category/:name" element={<Home />} />
       <Route path="/details/:id" element={<Details />} />
       <Route path="/create" element={<Create />} />
       <Route path="/edit/:id" element={<Edit />} />

     </Routes>
     

    </div>  
  );
};

export default App;
