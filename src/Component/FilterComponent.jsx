import React, { useContext } from "react";
import { food_items } from "../assets/CartAssetsAccess";
import { Cart } from "./Cart";
import { dataContext } from "../Context/UserContext";
export const FilterComponent = () => {
  // console.log(Cateogry);
  const { setval } = useContext(dataContext);
  const { setcateogry } = useContext(dataContext);
  console.log(setval);
  let finalCartlist = food_items;
  //
  // let cat = Cateogry.map((val)=>val.)
  //
  if (setcateogry !== "" && setcateogry !== "ALL") {
    finalCartlist = finalCartlist.filter(
      (item) => item.food_category.toUpperCase() === setcateogry
    );
  }

  // Seaech value

  finalCartlist = finalCartlist.filter((val) => {
    return val.food_name.toLowerCase().includes(setval.toLowerCase());
  });

  return (
    <>
      <Cart filter={finalCartlist} />
    </>
  );
};
