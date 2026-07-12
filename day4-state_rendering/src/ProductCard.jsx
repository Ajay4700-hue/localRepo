import React from "react";

const ProductCard = ({ product, del }) => {
  return (
    <div className="w-72 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      {/* Image */}
      <div className="h-52 flex items-center justify-center bg-gray-100 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full w-fit">
          {product.category}
        </span>

        <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 line-clamp-3">
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <p className="text-2xl font-bold text-green-600">
            ${product.price}
          </p>

          <div className="flex items-center gap-1 text-yellow-500">
            ⭐
            <span className="text-gray-700">{product.rating.rate}</span>
          </div>
        </div>

        <button
          onClick={() => del(product.id)}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-2xl font-semibold transition  "
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;