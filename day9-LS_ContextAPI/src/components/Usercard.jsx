import React from "react";

const Usercard = ({ user, setToggle, deleteUser,  setupdatedData }) => {
  return (
    <div className="p-4  border-white border rounded   bg-black text-white  flex flex-col gap-2">
      <div className="h-60 w-40 ">
        <img
          className="object-fit h-full w-full rounded-xl "
          src={user.image}
          alt="User"
        />
      </div>
      <div className="flex flex-col gap-2 ">
        <h1>{user.name}</h1>
        <p className="text-sm">{user.email}</p>
        <p className="text-sm">{user.mobile}</p>
      </div>
      <div className="flex justify-between w-full gap-4">
        <button
          onClick={() => {
            setupdatedData(user);
            setToggle((prev) => !prev);
          }}
          className="bg-yellow-500 py-2 px-3 rounded-2xl"
        >
          Update
        </button>
        <button
          onClick={() => deleteUser(user.id)}
          className="bg-red-500 py-2 px-3 rounded-2xl"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Usercard;
