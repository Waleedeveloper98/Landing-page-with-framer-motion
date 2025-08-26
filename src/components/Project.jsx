import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

const Project = ({ project }) => {
  const { Icon, title, description, image } = project;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const moveY = useTransform(scrollYProgress, [0, 1], [-100, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, 8]);
  return (
    <motion.div
      ref={ref}
      className="w-full h-screen  flex items-center justify-center"
    >
      <div className="w-4/5 max-w-4/5 mx-auto h-3/5 flex">
        <motion.div
          style={{ filter: useMotionTemplate`blur(${blur}px)` }}
          className="left w-1/2  h-full flex flex-col items-start justify-center"
        >
          <Icon className="bg-zinc-200 w-10 h-10 p-2 rounded-md" />
          <h2 className="title text-4xl font-medium my-4">{title}</h2>
          <p className="text-neutral-600 pr-10">{description}</p>
          <button className="px-4 py-2 rounded-md bg-(--color-primary) text-neutral-100 mt-4 text-shadow-lg font-medium text-sm">View</button>
        </motion.div>
        <div className="right w-1/2 h-full overflow-hidden rounded-lg shadow-2xl">
          <motion.img
            style={{ y: moveY, opacity }}
            className="w-full h-full object-cover scale-115"
            src={image}
            alt={title}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Project;
