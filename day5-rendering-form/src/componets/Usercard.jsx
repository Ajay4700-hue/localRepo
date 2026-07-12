import React from "react";

const Usercard = ({ user,deleteUser }) => {
  return (
    <div className="w-72 bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Top Section */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-24 flex justify-center">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white mt-10 bg-gray-200">
          <img
            src={
              user.image ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt={user.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* User Info */}
      <div className="pt-14 pb-6 px-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>

        <p className="text-gray-500 mt-2 break-words">{user.email}</p>

        <div className="mt-5">
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
            Active User
          </span>
        </div>

        <button
          onClick={() => deleteUser(user.email)}
          className="mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Delete User
        </button>
      </div>
    </div>
  );
};

export default Usercard;
