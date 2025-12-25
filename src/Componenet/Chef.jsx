import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MyStore } from "../Context/MyContext";
import ChefCard from "./CHefCard";

const Chef = () => {
  const navigate = useNavigate();

  const [dummyChefs, setDummyChefs] = useState([
  {
    name: "Ranveer Brar",
    speciality: "Modern Indian Food",
    experience: "30",
    ratings: "4.8",
    pic: "https://imgs.search.brave.com/UtdNKA4AcC92mFWnvLLn1ju02m57chVxOMqZHqT2nVs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/dGhld2Vlay5pbi9j/b250ZW50L2RhbS93/ZWVrL3dlZWsvbWFn/YXppbmUvdGhld2Vl/ay9sZWlzdXJlL2lt/YWdlcy8yMDI0LzUv/MjUvNjYtUmFudmVl/ci1CcmFyLWF0LWhp/cy1raXRjaGVuLXN0/dWRpby5qcGc",
  },
  {
    name: "Sanjeev Kapoor",
    speciality: "Indian Traditional Cuisine",
    experience: "30+",
    ratings: "4.9",
    pic: "https://imgs.search.brave.com/MV_q45vfvMvVxN0rw0Fyz39RNLt1RuN_KX-PEDeXiuI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmluYW5jaWFsZXhw/cmVzcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDkv/dHJhdmVsLWhvbWUt/ZGVjb3ItMTcuanBn/P3c9MTAyNA",
  },
  {
    name: "Vikas Khanna",
    speciality: "Fine Dining Indian",
    experience: "35",
    ratings: "4.7",
    pic: "https://imgs.search.brave.com/x97zjweSDtbLg8dcuykkcEYAOaScoJffbMxX3LMeRtY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E1LzM0/LzVlL2E1MzQ1ZTU0/NTI4Nzk3YmUwM2E3/MGRhZWJlNWI3Yzg1/LmpwZw",
  },
  {
    name: "Kunal Kapur",
    speciality: "North Indian Cuisine",
    experience: "25",
    ratings: "4.6",
    pic: "https://imgs.search.brave.com/e03LX66Wc8si3kZ2BKSf_PxF9GUCA7Rtj4dl8H1fpns/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmluYW5jaWFsZXhw/cmVzcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjQvMDgv/Q2hlZi1LdW5hbC1L/YXB1ci0xLmpwZz93/PTEwMjQ",
  },


  ]);

  console.log(dummyChefs);

  let { chefs } = useContext(MyStore);

  useEffect(() => {
    if (chefs.length) {
      chefs.map((elem) => setDummyChefs((prev) => [...prev, elem]));
    }
  }, [chefs.length]);

  return (
    <div className="flex w-full flex-col items-end gap-4 p-4">
      <button
        onClick={() => navigate("/add-chef")}
        className="px-4 py-2 w-40 text-xl  text-white bg-green-600/70 rounded-xl cursor-pointer"
      >
        Add Chef
      </button>
      <div className="flex gap-5 w-full">
        {dummyChefs.map((elem, i) => {
          return <ChefCard key={i} elem={elem} />;
        })}
      </div>
    </div>
  );
};

export default Chef;