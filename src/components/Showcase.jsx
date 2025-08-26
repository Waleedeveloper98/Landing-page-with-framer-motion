import { GalleryVertical, MessageCircleMore, ShoppingBag } from "lucide-react";
import React from "react";
import Project from "./Project";

const Showcase = () => {
  const projects = [
    {
      title: "Portfolio Website",
      Icon: GalleryVertical,
      description:
        "A modern responsive portfolio site.\nBuilt with React and Tailwind CSS.",
      image: "https://i.pinimg.com/1200x/6a/56/62/6a5662bfa34ac1b0932868e4707ea17d.jpg",
    },
    {
      title: "E-Commerce App",
      Icon: ShoppingBag,
      description:
        "Full-stack e-commerce application.\nSupports cart, checkout, and payments.",
      image: "https://i.pinimg.com/1200x/02/8e/ce/028ece2baa219ad700d5c3be14f5e150.jpg",
    },
    {
      title: "Chat Application",
      Icon: MessageCircleMore,
      description:
        "Real-time chat app with WebSockets.\nIncludes private and group messaging.",
      image: "https://i.pinimg.com/1200x/09/21/ae/0921ae9f816fd76bf3ae3bcd03c19ab0.jpg",
    },
  ];

  return <div className="w-full min-h-screen ">
    {projects.map((project)=>(
        <Project key={project.title} project={project}/>
    ))}
  </div>;
};

export default Showcase;
