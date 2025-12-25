import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../Context/MyContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const AddChef = () => {
  const navigate = useNavigate();
  const { recipes, setRecipes } = useContext(MyStore);

  let { chefs, setChefs } = useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    let updatedChefArr = [...chefs, data];
    setChefs(updatedChefArr);
    localStorage.setItem("chefs", JSON.stringify(updatedChefArr));
    toast.success("Chef added successfully");
    reset();
    navigate("/chef");
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <h2 className="text-2xl mb-6 font-semibold">Add Chef Detail</h2>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Chef Name</label>
          <input
            {...register("name", { required: "Chef name is required" })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter Chef name"
          />
          {errors.name && (
            <p className="text-red-500 text-xs italic">{errors.name.message}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Chef Speciality</label>
          <input
            {...register("speciality", {
              required: "Chef Speciality is required",
            })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter chef speciality"
          />
          {errors.speciality && (
            <p className="text-red-500 text-xs italic">
              {errors.speciality.message}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Chef Experience</label>
          <input
            {...register("experience", {
              required: "chefExperience is required",
            })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter chef experience"
          />
          {errors.experience && (
            <p className="text-red-500 text-xs italic">
              {errors.experience.message}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Chef Ratings</label>
          <input
            {...register("ratings", {
              required: "chefExperience is required",
            })}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            placeholder="Enter chef experience"
          />
          {errors.ratings && (
            <p className="text-red-500 text-xs italic">
              {errors.ratings.message}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Chef Image</label>
          <input
            {...register("pic", { required: "Recipe image is required" })}
            className="border rounded w-full p-2"
            type="url"
            placeholder="Image url"
            accept="image/*"
          />
          {errors.pic && (
            <p className="text-red-500 text-xs italic">{errors.pic.message}</p>
          )}
        </div>

        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default AddChef;