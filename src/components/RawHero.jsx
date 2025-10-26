import React from "react";

const RawHero = () => {
  return (
    <section className="relative h-[700px] flex items-center hero-bg bg-cover bg-center">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Life Without Liberty, As Like Hell.
          </h1>
          <p className="text-lg mb-8 text-gray-200">
            Lorem ipsum has been the industry's standard dummy text ever since
            the scrambled it to make.
          </p>
          <a
            className="border-2 border-white text-white px-8 py-3 rounded font-semibold hover:bg-white hover:text-primary transition-colors"
            href="#"
          >
            JOIN OUR CAMPAIGN
          </a>
        </div>
      </div>
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
        <button className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors flex items-center justify-center">
          <span className="material-icons-outlined">chevron_left</span>
        </button>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10">
        <button className="w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors flex items-center justify-center">
          <span className="material-icons-outlined">chevron_right</span>
        </button>
      </div>
    </section>
  );
};

export default RawHero;
