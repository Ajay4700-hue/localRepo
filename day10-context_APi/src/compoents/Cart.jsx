import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Cart = () => {
  let { cartItems } = useContext(MyShop);
  // Remove item from cart
  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
  };

  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex justify-center items-center h-[60vh]">
          <h2 className="text-3xl text-gray-500">Your cart is empty 😢</h2>
        </div>
      ) : (
        <div className="flex gap-8">
          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 flex gap-6"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-36 h-36 object-contain"
                />

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <h2 className="text-xl font-semibold line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        ${item.price}
                      </p>

                      <p className="text-yellow-500">
                        ⭐ {item.rating.rate} ({item.rating.count})
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-80 bg-white shadow-md rounded-xl p-6 h-fit sticky top-5">
            <h2 className="text-2xl font-bold mb-5">Order Summary</h2>

            <div className="flex justify-between text-lg mb-3">
              <span>Total Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between text-2xl font-bold mb-6">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
