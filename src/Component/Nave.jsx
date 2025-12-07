import React, { useContext } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FaShoppingBag } from "react-icons/fa";
import { dataContext } from "../Context/UserContext";
import { Link, Links } from "react-router";
// import {  } from "";
export const Nave = () => {
  const { setval, updataval } = useContext(dataContext);

  let inputcominfval = (event) => {
    // event.preventDefault();
    updataval(event.target.value);
  };

  return (
    <>
      <div className="w-full h-[70px] flex justify-between items-center px-5 md:px-8">
        <Link to="/">
          <div className="h-[50px] w-[50px] bg-white flex justify-center items-center rounded-md shadow-xl">
            <MdFastfood className="h-[25px] w-[25px] text-green-500 " />
          </div>
        </Link>

        <form
          action=""
          className="md:w-[45%] bg-white h-[50px] flex items-center gap-3 px-3 rounded-md shadow-md w-[60%]"
          onSubmit={(e) => e.preventDefault()}
        >
          <IoSearch className="text-green-500 h-[19px]  w-[19px]" />
          <input
            type="text"
            value={setval}
            placeholder="Search ....Here"
            onChange={inputcominfval}
            className="bg-white w-[80%] outline-none text-[13px] md:text-[18px] "
          />
        </form>
        <Link to="/cart">
          <div className="h-[50px] w-[50px] bg-white flex justify-center items-center rounded-md shadow-xl relative">
            <span className="absolute top-0 right-2 text-green-600">0</span>
            <FaShoppingBag className="h-[25px] w-[25px] text-green-500 " />
          </div>
        </Link>
      </div>
    </>
  );
};
