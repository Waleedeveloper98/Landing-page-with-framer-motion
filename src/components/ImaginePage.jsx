import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import React, { useRef } from "react";

const ImaginePage = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    console.log(latest);
  });
  const width = useTransform(scrollYProgress, [0.35, 0.65], ["0%", "90%"]);
  const height = useTransform(scrollYProgress, [0.35, 0.65], ["0%", "40%"]);
  const y = useTransform(scrollYProgress, [0.35, 0.6], [20, 750]);
  const opacity = useTransform(scrollYProgress, [0.54, 0.57, 0.76], [0, 1, 0]);
  return (
    <div ref={ref} className="relative w-full h-[220vh] pt-20">
      <motion.div
        style={{ width, height, y }}
        className="absolute left-1/2 top-0 z-50 -translate-x-1/2 rounded-xl overflow-hidden"
      >
        <img
          className="w-full h-full object-cover"
          src="https://i.pinimg.com/1200x/ec/b8/96/ecb89619a6090ba8201fedca09652b10.jpg"
          alt=""
        />
      </motion.div>
      <motion.h2
        style={{ opacity }}
        className="magic text-center text-8xl absolute top-1/2 left-1/2 -translate-x-1/2"
      >
        Motion Magic
      </motion.h2>
    </div>
  );
};

export default ImaginePage;
