import React from "react";
import Navbar from "./Navbar";
import Card from "./Card";
import { motion } from "motion/react";

const Hero = () => {
  const cards = [
    {
      height: 288, // h-72
      src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      height: 224, // h-56
      src: "https://images.unsplash.com/photo-1496871455396-14e56815f1f4?q=80&w=668&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      height: 176, // h-44
      src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1194&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      height: 224, // h-56
      src: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?q=80&w=690&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      height: 288, // h-72
      src: "https://images.unsplash.com/photo-1495954380655-01609180eda3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const str = "The Future of Manufacturing with Latest Technology";

  // Heading variants
  const parent = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { delayChildren: 2, staggerChildren: 0.02 },
    },
  };

  const child = {
    initial: { y: 50, color: "#737373", opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      color: "#000000",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  // Cards variants
  const cardsParent = {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delayChildren: 3.2, staggerChildren: 0.45 },
    },
  };

  const cardsChild = (height) => ({
    initial: { height: 0, opacity: 0 },
    animate: {
      height,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  });

  return (
    <div className="w-full min-h-screen">
      <Navbar />

      {/* Heading */}
      <div className="mt-6 overflow-hidden">
        <motion.h1
          variants={parent}
          initial="initial"
          animate="animate"
          className="text-center text-6xl w-[64%] mx-auto font-medium leading-20"
        >
          {str.split("").map((char, idx) => (
            <motion.span className="inline-block" variants={child} key={idx}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>
      </div>

      {/* Cards */}
      <motion.div
        variants={cardsParent}
        initial="initial"
        animate="animate"
        className="cards flex items-end justify-center gap-4 pt-10"
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            variants={cardsChild(card.height)}
            className="w-[18%]"
          >
            <Card card={card} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Hero;
