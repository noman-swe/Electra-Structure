import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-cover bg-center py-32 bg-[url('/images/bdflag.jpg')]">
      {/* <div className="absolute inset-0 bg-[#70747D] bg-opacity-60"></div> */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold font-display">
          Contact Us
        </h1>
        <p className="mt-4 text-lg">
          <a className="hover:text-primary" href="#">
            Home
          </a>
          <span className="mx-2">•</span>
          <span>Contact</span>
        </p>
      </div>
    </section>
  );
};

export default Hero;
