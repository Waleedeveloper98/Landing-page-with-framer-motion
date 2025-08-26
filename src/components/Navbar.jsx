import React from "react";
import Button from "./Button";
import { motion } from "motion/react";

const Navbar = () => {
  const parent = {
    initial: { y: -100 },
    animate: {
      y: [50, 0],
      transition: {
        duration: .7,
        ease: "easeInOut",
        staggerChildren: 0.15,
        when: "beforeChildren",
      },
    },
  };

  const child = {
    initial: { y: 20, filter: "blur(10px)", opacity: 0 },
    animate: {
      y: 0,
      filter: "blur(0px)",
      opacity: 1,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  return (
    <motion.nav
      variants={parent}
      initial="initial"
      animate="animate"
      className="px-10 h-20 flex items-center justify-between border-b"
    >
      {/* Logo */}
      <motion.h2
        variants={child}
        className="text-3xl font-bold text-(--color-primary)"
      >
        Logo
      </motion.h2>

      {/* Menu */}
      <motion.ul
        variants={parent}
        className="flex gap-13 text-(--color-primary)"
      >
        {["Home", "About", "Contact", "Pricing"].map((li, idx) => (
          <motion.li variants={child} className="cursor-pointer" key={idx}>
            {li}
          </motion.li>
        ))}
      </motion.ul>

      {/* Button */}
      <motion.div variants={child}>
        <Button text="Sign Up" bgColor="bg-(--color-primary)" />
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
