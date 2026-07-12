import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Navbar = () => {

   let {setIsCartOpen}=useContext(MyShop)
  return (
    <div className="flex rounded item-center justify-between bg-black p-5 text-white">
      <div>
        <h1>Logo</h1>
      </div>
      <div className="flex gap-10 text-xl">
        <p className="cursor-pointer" onClick={() => setIsCartOpen(false)}>
          Home
        </p>
        <p className="cursor-pointer" onClick={() => setIsCartOpen(true)}>
          Cart
        </p>
      </div>
      <button className="cursor-pointer ">Login</button>
    </div>
  );
};

export default Navbar;
