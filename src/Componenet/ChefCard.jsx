import React from "react";


const ChefCard = ({ elem }) => {
  return (
    <div className="w-[20%] p-4 rounded-xl border border-gray-300 shadow-xl flex flex-col gap-4">
      <div className="h-[70%] w-full overflow-hidden rounded-xl">
        <img className="h-full w-full object-contain" src={elem.pic} alt="" />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold capitalize">{elem.name}</h1>
        <p className="text-gray-500">{elem.speciality}</p>
        <p className="text-gray-500">{elem.experience} years</p>
        <p className="mb-3">{elem.ratings}⭐ </p>
        <button className="px-4 py-2 text-xl text-white bg-green-600/70 rounded-xl cursor-pointer">
          Hire
        </button>
      </div>
    </div>
  );
};

export default ChefCard;