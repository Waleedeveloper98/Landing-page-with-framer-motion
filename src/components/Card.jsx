import React from "react";

const Card = ({ card }) => {
  const { src } = card;
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl h-full">
      <img className="w-full h-full object-cover" src={src} alt="" />
    </div>
  );
};

export default Card;
