import React from "react";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import ImaginePage from "./components/ImaginePage";
import Footer from "./components/Footer";


const App = () => {
 

  return (
    <div className="w-full bg-(--color-bg)">
      <Hero />
      <Showcase />
      <ImaginePage />
      <Footer />
    </div>
  );
};

export default App;
