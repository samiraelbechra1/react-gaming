import React from "react";
import man from "../assets/h3-about-img.png";
import ticker from "../assets/Ticker.png";
import imf1 from "../assets/h3-about-img-02.png";
import imf2 from "../assets/h3-project-01.png";
import imf3 from "../assets/h3-project-02.png";
import imf4 from "../assets/h3-project-03.png";
import imf5 from "../assets/h3-project-04.png";

function Section2() {
  return (
    <>
      {/* Spin animation */}
      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <section className="relative bg-black py-32 overflow-hidden">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-24 px-12">
          {/* LEFT */}
          <div className="relative">
            <h1 className="font-anton uppercase leading-none mb-10">
              <span className="block text-white text-[64px]">ALVIDO</span>
              <span className="block text-[#3DFF6F] text-[72px]">GAME STUDIO</span>
            </h1>

            <div className="relative overflow-hidden">
              <img src={man} alt="Astronaut" className="w-full max-w-[560px]" />
            </div>

            <p className="mt-10 max-w-[560px] text-white/60 leading-relaxed">
              Build and engage with your gaming community through our community
              management services. From social media management. Take your game
              to the next level with our game publishing services. We provide
              comprehensive support and guidance.
            </p>
          </div>

          {/* RIGHT */}
          <div className="relative flex flex-col justify-between">
            {/* ROTATING TICKER */}
            <div className="relative mb-16 flex justify-center">
              <img
                src={ticker}
                alt="Ticker"
                className="w-[220px]"
                style={{ animation: "spinSlow 14s linear infinite" }}
              />
            </div>

            <p className="max-w-[420px] text-white/60 leading-relaxed mb-12">
              Driven by innovation and creativity, we’re constantly evolving and
              expanding our platform to bring you the latest and greatest in
              gaming. From exciting new releases to classic favorites.
            </p>

            {/* BUTTON */}
            <button className="group relative w-fit px-10 py-4 border border-[#3DFF6F] text-black bg-[#3DFF6F] uppercase tracking-widest font-semibold transition-all duration-300 hover:bg-transparent hover:text-[#3DFF6F]">
              GET IN TOUCH →
              <span className="absolute inset-0 -z-10 bg-[#3DFF6F]/30 blur-xl opacity-0 group-hover:opacity-100 transition" />
            </button>

            {/* BOTTOM IMAGE */}
            <div className="mt-20">
              <img src={imf1} alt="Scene" className="w-full max-w-[560px]" />
            </div>
          </div>
        </div>

            {/* IMAGE SLID SECTION */}
        <div className="mt-40">

            {/* PROJECT ITEM */}
            <a href="/projects/assassins-creed-valhalla" className="block">
                <div className="relative h-[520px] overflow-hidden group">
                <img
                    src={imf2}
                    alt="Assassin's Creed Valhalla"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* TEXT */}
                <div className="relative z-10 h-full flex flex-col justify-end px-16 pb-20">
                    <span className="text-white/80 text-sm mb-3">
                    Action – Adventure
                    </span>

                    <h2 className="text-white font-anton text-[56px] leading-none transition-colors duration-300 group-hover:text-[#3DFF6F]">
                    ASSASSIN&apos;S CREED VALHALLA
                    </h2>
                </div>
                </div>
            </a>

            {/* PROJECT ITEM */}
            <a href="/projects/call-of-duty-warzone" className="block">
                <div className="relative h-[520px] overflow-hidden group">
                <img
                    src={imf4}
                    alt="Call of Duty Warzone"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end px-16 pb-20">
                    <span className="text-white/80 text-sm mb-3">
                    Action – Adventure
                    </span>
                    <h2 className="text-white font-anton text-[56px] leading-none group-hover:text-[#3DFF6F] transition">
                    CALL OF DUTY WARZONE
                    </h2>
                </div>
                </div>
            </a>

            {/* PROJECT ITEM */}
            <a href="/projects/astro-dead-or-alive" className="block">
                <div className="relative h-[520px] overflow-hidden group">
                <img
                    src={imf3}
                    alt="Astro Dead or Alive"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end px-16 pb-20">
                    <span className="text-white/80 text-sm mb-3">
                    Adventure – PVP
                    </span>
                    <h2 className="text-white font-anton text-[56px] leading-none group-hover:text-[#3DFF6F] transition">
                    ASTRO: DEAD OR ALIVE
                    </h2>
                </div>
                </div>
            </a>

            {/* PROJECT ITEM */}
            <a href="/projects/thor-love-and-thunder" className="block">
                <div className="relative h-[520px] overflow-hidden group">
                <img
                    src={imf5}
                    alt="Thor Love & Thunder"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end px-16 pb-20">
                    <span className="text-white/80 text-sm mb-3">
                    Battle Royal – Multiplayer – PVP
                    </span>
                    <h2 className="text-white font-anton text-[56px] leading-none uppercase group-hover:text-[#3DFF6F] transition">
                    THOR: LOVE & THUNDER
                    </h2>
                </div>
                </div>
            </a>

            </div>


        
             
      </section>
    </>
  );
}

export default Section2;
