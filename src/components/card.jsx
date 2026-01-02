import React, { useState } from "react";

const card = () => {
  let [num, setNum] = useState(0);

  let inc = () => {
    setNum(num+ 1);
  };
  let dec = () => {
    setNum(num-1);
  };

  return (
    <div className=" bg-gray-800 rounded">
      <h1 className="text-center text-5xl p-10">{num}</h1>
      <button
        onClick={dec}
        className="mx-2 my-5 active:scale-95 cursor-pointer bg-red-500 px-5 rounded py-3 font-bold text-2xl"
      >
        Decrease
      </button>
      <button
        onClick={inc}
        className="mx-2 my-5 active:scale-95 cursor-pointer bg-green-500 px-5 rounded py-3 font-bold text-2xl"
      >
        Increase
      </button>
    </div>
  );
};

export default card;
