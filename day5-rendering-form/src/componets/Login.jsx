import React from "react";

const Login = ({ setToggle }) => {
  return (
    <div className="bg-white w-96 p-6 rounded-xl flex flex-col gap-4 shadow-lg">
      <h1 className="text-2xl font-bold text-center">Login</h1>

      <form className="flex flex-col gap-4">
        <input
          className="p-2 border border-gray-400 rounded"
          type="email"
          placeholder="Email"
        />

        <input
          className="p-2 border border-gray-400 rounded"
          type="password"
          placeholder="Password"
        />

        <button
          type="submit"
          className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Login
        </button>
      </form>

      <p className="text-center">
        Don't have an account?{" "}
        <span
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-600 underline cursor-pointer"
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
