import React, { createContext, useState } from "react";

export const dataContext = createContext();
//
//
export const UserContext = ({ children }) => {
  const [setval, updataval] = useState("");
  const [setcateogry, updatecateogry] = useState("");
  const [setCart, updateCart] = useState("");
  const [cartArry, updacartArry] = useState([]);

  // calculation

  let data = {
    setval,
    updataval,
    setcateogry,
    updatecateogry,
    setCart,
    updateCart,
    cartArry,
    updacartArry,
  };
  return (
    <>
      <dataContext.Provider value={data}>{children}</dataContext.Provider>
    </>
  );
};
