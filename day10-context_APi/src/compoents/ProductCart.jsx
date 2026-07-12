import React, { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { MyShop } from "../context/MyWebsite";

const ProductCard = ({ product }) => {
  let { setCartItems } = useContext(MyShop);
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl duration-300 group border border-gray-200">
      {/* Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 object-contain group-hover:scale-110 duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">
        {/* Category */}
        <span className="bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full w-fit capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-lg font-semibold line-clamp-2">{product.title}</h2>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span>{product.rating.rate}</span>
            <span className="text-gray-400">({product.rating.count})</span>
          </div>

          <h3 className="text-2xl font-bold text-green-600">
            ${product.price}
          </h3>
        </div>

        {/* Button */}
        <button
          onClick={() => setCartItems((prev) => [...prev, product])}
          className="bg-black text-white py-2 rounded-lg hover:bg-indigo-600 duration-300"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
