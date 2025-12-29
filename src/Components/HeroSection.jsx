import React from "react";
import bg1 from "../assets/hero-bg1-1.png";
import bg2 from "../assets/hero-bg1-2.png";
import girl from "../assets/h3-hero-img-01.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import pokin from "../assets/h3-client-img-04.svg"; 
import codepin from "../assets/h3-client-img-03.svg"; 
import piklo from "../assets/h3-client-img-01.svg"; 
import qpli from "../assets/h3-client-img-05.svg"; 
import astro from "../assets/h3-client-img-02.svg";

function HeroSection() {
  return (
    <>
    <section
      className="
       relative min-h-screen overflow-hidden text-white
        before:absolute before:inset-0 before:z-[1]
        before:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.85),rgba(0,0,0,0.95))]
        after:absolute after:inset-0 after:z-[2] after:pointer-events-none
        after:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
        after:bg-[length:60px_60px]
      "
    >
      {/* BACKGROUNDS */}
      <img
        src={bg2}
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <img
        src={bg1}
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-40"
      />

      {/* CONTENT */}
      <div className="relative z-3 mx-auto flex min-h-screen max-w-[1400px] items-center px-16">
        {/* LEFT */}
        <div className="max-w-[900px]">
          <p className="mb-6 text-sm uppercase font-anton tracking-[3px] text-[#3DFF6F] underline decoration-[#3DFF6F] decoration-2 underline-offset-4">
            UPCOMING GAME
          </p>

          {/* TITLE */}
          <h1 className="font-anton text-[80px] font-normal leading-[0.95]">
            <span className="text-white font-anton">TRAVIS </span>
            <span className="text-[#3DFF6F] font-anton">SCOTT PRO</span>
          </h1>

          <h2 className="mt-6 font-anton text-[84px] leading-[0.95]">
            <span className="text-transparent [-webkit-text-stroke:2px_#3DFF6F]">
              WAR
            </span>{" "}
            <span className="text-white">TOUR</span>
          </h2>

          {/* ACTIONS */}
          <div className="mt-12 flex items-center gap-10">
            <button className="h-[56px] px-10 font-anton text-sm uppercase bg-[#3DFF6F] text-black transition hover:bg-[#2be05d]">
              GET LAUNCHER →
            </button>

            <button className="flex items-center gap-4 font-semibold">
              <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-white/30">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white">
                  <FontAwesomeIcon
                    icon={faPlay}
                    className="text-black text-[14px]"
                  />
                </span>
              </span>
              WATCH TRAILER
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative ml-auto w-[860px]">
          {/* GREEN CIRCLE */}
          <div className="absolute left-[200px] top-[120px] h-[500px] w-[500px] rounded-full bg-[#3DFF6F]/30" />

          <img
            src={girl}
            alt="Hero"
            className="relative z-[5] left-[80px] -bottom-[30px] w-full"/>
        </div>
         
      </div>
 
    
    </section>
      <div className="relative bg-[#050b0d] overflow-hidden"> 
          {/* DIAGONAL GREEN LINE */} 
          {/* DIAGONAL GREEN LINE */} 
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-[110px] left-0 w-full h-[120px] z-[10] " > 
            <path d="M0,80 L300,90 L600,85 L900,75 L1200,65 L1440,55" fill="none" stroke="#3DFF6F" strokeWidth="2" /> 
            </svg> {/* LOGOS */} 
        <div className="relative z-10 mx-auto max-w-[1200px] py-24 flex items-center justify-between opacity-60"> 
          <img src={pokin} alt="Rokin" className="h-8 grayscale hover:grayscale-0 transition" /> 
          <img src={codepin} alt="COD PC" className="h-8 grayscale hover:grayscale-0 transition" /> 
          <img src={piklo} alt="Piklo" className="h-8 grayscale hover:grayscale-0 transition" /> 
          <img src={qpli} alt="AI Core" className="h-8 grayscale hover:grayscale-0 transition" /> 
          <img src={astro} alt="Astro" className="h-8 grayscale hover:grayscale-0 transition" /> 
        </div> 
      </div>

</>
  );
}

export default HeroSection;
