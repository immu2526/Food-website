import React, { useContext } from "react";
import { food_items } from "../assets/CartAssetsAccess";
import { LuVegan } from "react-icons/lu";
import { GiChicken } from "react-icons/gi";
import { dataContext } from "../Context/UserContext";

export const Cart = ({ filter }) => {
  const { cartArry, updacartArry } = useContext(dataContext);

  let CartAdd = (id) => {
    let items = food_items.find((val) => val.id === id);
    if (items) {
      updacartArry([...cartArry, items]);
    }
  };

  return (
    <>
      <div className="flex w-[99.9%] justify-center items-center flex-wrap gap-4   mt-[18px]">
        {filter.map((val) => (
          <div
            key={val.id}
            className="h-[250px] w-[200px] bg-white shadow-md rounded-md flex flex-col"
          >
            <div className="w-[99.9%] h-[70%] overflow-hidden rounded-lg bg-contain p-[7px] ">
              <img
                src={val.food_image}
                alt={val.food_name}
                className="object-center w-[99.9%] h-[99.9%] rounded-lg"
              />
            </div>
            <div className=" ml-[7px] font-bold capitalize ">
              {val.food_name}
            </div>
            <div className="flex justify-between px-2  mt-1">
              <p>
                <LuVegan className="inline-block text-green-500" />
                {val.food_type}
              </p>

              <p>
                <GiChicken className="inline-block text-red-500" />
                {val.food_type}
              </p>
            </div>
            <div class="d-grid gap-2">
              <button
                className="bg-green-500 text-white px-2 py-1.5 rounded hover:bg-green-400 transition-all"
                type="button"
                onClick={() => {
                  CartAdd(val.id);
                }}
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
