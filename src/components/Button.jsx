import React from "react";

const Button = ({ text, bgColor }) => {
  return (
    <button
      className={`
    ${bgColor}
    text-neutral-100 px-6 py-3 rounded-full cursor-pointer`}
    >
      {text}
    </button>
  );
};

export default Button;
