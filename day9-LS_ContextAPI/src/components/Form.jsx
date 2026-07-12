import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
const Form = ({ setUsers, setToggle, users, updatedData }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: updatedData,
  });

  const submitHandler = (data) => {
    if (updatedData) {
      //update code
      setUsers((prev) => {
        return prev.map((val) => {
          return val.id === updatedData.id ? { ...data } : val;
        });
      });
    } else {
      let arr = [...users, { ...data, id: nanoid() }];
      console.log(users);
      setUsers(arr);
      localStorage.setItem("users", JSON.stringify(arr));
    }
    reset();
    setToggle((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <h1 className="text-xl font-bold">Create User</h1>

      <form
        onSubmit={handleSubmit(submitHandler)}
        className="w-96 flex flex-col gap-3 p-4 rounded-xl border bg-black text-white border-white"
      >
        {/* Name */}
        <input
          {...register("name", {
            required: "Name is required",
            validate: (value) => value.trim() !== "" || "Name cannot be empty",
          })}
          className="p-2 rounded-xl outline-none border border-white"
          type="text"
          placeholder="Name"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        {/* Email */}
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
          className="p-2 rounded-xl outline-none border border-white"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        {/* Mobile */}
        <input
          {...register("mobile", {
            required: "Mobile number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Mobile number must be exactly 10 digits",
            },
          })}
          className="p-2 rounded-xl outline-none border border-white"
          type="text"
          placeholder="Mobile Number"
        />
        {errors.mobile && (
          <p className="text-red-500">{errors.mobile.message}</p>
        )}

        {/* Image URL */}
        <input
          {...register("image", {
            required: "Image URL is required",
          })}
          className="p-2 rounded-xl outline-none border border-white"
          type="url"
          placeholder="Image URL"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        {/* Button */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 transition p-3 rounded-xl font-semibold cursor-pointer"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default Form;
