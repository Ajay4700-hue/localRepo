import React from "react";

const Navbar = ({ setToggle }) => {
  return (
    <div className="p-2">
      <div className="p-4  flex items-center justify-between bg-black text-white rounded-2xl">
        <div className="">
          <img
            width={40}
            className="rounded-full"
            src="https://imgs.search.brave.com/uLBof4CfMFZUBzdl-AsLKFK0DWexXl3IWGZcdI74_4s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L2ZyZWUtdmVjdG9y/L2JsdWUtY2lyY2xl/LXdpdGgtd2hpdGUt/dXNlcl83ODM3MC00/NzA3LmpwZz9zZW10/PWFpc19oeWJyaWQm/dz03NDAmcT04MA"
            alt=""
          />
        </div>
        <div className="flex gap-6 font-semibold ">
          <p>Home</p>
          <p>About</p>
          <p>Contact</p>
        </div>
        <button
          onClick={() => setToggle((prev) => !prev)}
          className="bg-blue-600 rounded-2xl p-2 cursor-pointer"
        >
          Create User
        </button>
      </div>
    </div>
  );
};

export default Navbar;
