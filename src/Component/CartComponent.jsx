import React, { useContext, useState } from "react";
import { Nave } from "./Nave";
import { dataContext } from "../Context/UserContext";
// import { FaPlus } from "react-icons/fa6";

export const CartComponent = () => {
  const { cartArry, updacartArry } = useContext(dataContext);

  // let finalprice = "";
  let price = cartArry.reduce((accu, curr) => {
    return accu + curr.price * curr.food_quantity;
  }, 0);
  // console.log(price);
  let count = cartArry.length;
  let shipping = 40;
  let finalPrice = shipping + price;
  // console.log(count);
  // console.log("This is the cart list", cartArry);

  // Remove form the list

  let RemoveList = (id) => {
    updacartArry(
      cartArry.filter((val) => {
        return val.id !== id;
      })
    );
  };

  // Add more
  const increaseQty = (id) => {
    const updated = cartArry.map((item) =>
      item.id === id
        ? {
            ...item,
            food_quantity: item.food_quantity + 1,
          }
        : item
    );
    updacartArry(updated);
  };

  // decrease items

  const decreaseQty = (id) => {
    const updated = cartArry.map((item) =>
      item.id === id
        ? {
            ...item,
            food_quantity: item.food_quantity - 1,
          }
        : item
    );
    updacartArry(updated);
  };

  return (
    <>
      <div className="bg-slate-300 w-full min-h-screen">
        <Nave />

        <div className="flex flex-col lg:flex-row w-full gap-6 mt-10">
          {/* ------------------------- LEFT SIDE CART ------------------------- */}
          <div className="w-full lg:w-[60%] bg-white rounded-xl p-4 md:p-6 shadow">
            <h2 className="text-lg md:text-xl font-semibold">Ordered items</h2>
            <hr className="my-3 md:my-4" />

            <p className="text-gray-600 mb-4 text-sm md:text-base">
              Ordered List
              <br /> You have {count} item in your cart
            </p>

            {/* Cart Item Component */}
            {cartArry.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border rounded-xl p-4 mb-4 shadow-sm"
              >
                {/* Product Info */}
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-0">
                  <img
                    src={item.food_image}
                    alt="food"
                    className="h-[60px] w-[60px] sm:h-[70px] sm:w-[70px] rounded-lg object-cover"
                  />

                  <div>
                    <p className="font-medium text-base sm:text-lg">
                      {item.food_name}
                    </p>
                    <p className="text-gray-500 text-sm">{item.food_name}</p>
                  </div>
                </div>

                {/* Quantity + Price + Delete */}
                <div className="flex items-center gap-4 sm:gap-6 justify-between sm:justify-end w-full sm:w-auto">
                  {/* Counter */}
                  <div className="flex items-center border rounded-lg px-3 py-1">
                    <button
                      onClick={() => {
                        decreaseQty(item.id);
                      }}
                      className="text-xl font-bold"
                    >
                      -
                    </button>
                    <span className="mx-3 font-semibold">
                      {item.food_quantity}
                    </span>
                    <button
                      onClick={() => {
                        increaseQty(item.id);
                      }}
                      className="text-xl font-bold"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-semibold text-sm sm:text-base">
                    ₹{item.price * item.food_quantity}
                  </p>

                  <button
                    className="text-gray-500 hover:text-red-500 text-lg"
                    onClick={() => {
                      RemoveList(item.id);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ------------------------- RIGHT SIDE PAYMENT CARD ------------------------- */}
          <div className="w-full lg:w-[35%] bg-indigo-600 text-white rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="flex justify-between items-center">
              <h2 className="text-lg md:text-xl font-bold">Card Details</h2>

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="profile"
                className="h-[40px] w-[40px] md:h-[50px] md:w-[50px] rounded-full"
              />
            </div>

            {/* Card Logos */}
            <p className="mt-4 mb-2 text-sm md:text-base">Card type</p>

            <div className="flex items-center gap-2 md:gap-3 flex-wrap">
              <img
                className="h-6 md:h-8"
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
              />
              <img
                className="h-6 md:h-8"
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
              />
              <img
                className="h-6 md:h-8"
                src="https://upload.wikimedia.org/wikipedia/commons/3/30/Rupay-Logo.png"
              />

              <button className="bg-white text-indigo-700 px-2 py-1 rounded-md text-xs md:text-sm">
                See all
              </button>
            </div>

            {/* Form */}
            <input
              placeholder="Name on card"
              className="mt-4 w-full p-2 rounded-md text-gray-700 text-sm md:text-base"
            />

            <input
              placeholder="Card Number"
              className="mt-3 w-full p-2 rounded-md text-gray-700 text-sm md:text-base"
            />

            <div className="flex gap-3 mt-3">
              <input
                placeholder="mm/yy"
                className="w-1/2 p-2 rounded-md text-gray-700 text-sm md:text-base"
              />
              <input
                placeholder="CVV"
                className="w-1/2 p-2 rounded-md text-gray-700 text-sm md:text-base"
              />
            </div>

            {/* Summary */}
            <div className="mt-6 text-xs md:text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹ {price}</span>
              </div>

              <div className="flex justify-between mt-1">
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>

              <div className="flex justify-between font-bold text-lg md:text-xl mt-3">
                <span>Total (Tax Incl.)</span>
                <span>₹{finalPrice}</span>
              </div>
            </div>

            {/* Button */}
            <button className="mt-6 w-full bg-green-400 text-indigo-900 py-3 text-base md:text-lg rounded-lg font-bold">
              ₹{finalPrice} — Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
