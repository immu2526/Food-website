import React, { useContext, useState } from "react";
import { Nave } from "../Component/Nave";
import { Cateogry } from "../assets/Cateogry";
// import { Cart } from "../Component/Cart";
import { FilterComponent } from "../Component/FilterComponent";
import { dataContext } from "../Context/UserContext";

export const Home = () => {
  const { setcateogry, updatecateogry } = useContext(dataContext);

  let catefilter = (item) => {
    // console.log(item);
    updatecateogry(item);
  };

  console.log(setcateogry);
  return (
    <>
      <div className="bg-slate-300 w-full min-h-screen">
        <Nave />
        <div className="flex flex-wrap justify-center items-center gap-2 w-[99.9%]">
          {Cateogry.map((val, ind) => (
            <div
              onClick={() => catefilter(val.itemName.toUpperCase())}
              key={ind}
              className="h-[70px] w-[70px] bg-gray-50 flex flex-col justify-center items-center rounded-md hover:bg-green-300 cursor-pointer transition-all duration-100 text-[10px] md:text-[15px] md:h-[150px] md:w-[150px]"
            >
              {val.img}
              {val.itemName}
            </div>
          ))}
        </div>
        <FilterComponent />
        {/* <Cart /> */}
      </div>
    </>
  );
};
