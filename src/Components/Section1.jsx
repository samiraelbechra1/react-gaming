import React from "react";
import iconfr from "../assets/h2-service02.png";
import iconf from "../assets/h2-service01.png";
import iconfg from "../assets/h2-service03.png";

function Section1() {
  return (
    <section className="">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-3">

        {/* CARD 1 */}
        <div className="border-r border-white/5 px-14 py-16">
          <img src={iconf} alt="icon" className="text-[#3DFF6F] text-5xl mb-8" />

          <h3
              className="
                font-anton 
                text-[42px] 
                leading-tight 
                mb-6 
                uppercase
                text-transparent
                [-webkit-text-stroke:1.5px_#ffffff]
                transition-all
                duration-300
                hover:text-white
              "
            >
              Game <br /> Development
            </h3>


          <p className="text-white/60 leading-relaxed mb-8">
            Our team of experienced developers specializes in creating
            engaging and immersive gaming experiences across various platforms.
          </p>

         <a
            href="#"
            className="group inline-flex items-center gap-4 text-sm uppercase tracking-widest text-white font-semibold"
          >
            {/* LINE */}
            <span className="relative block h-[1px] w-10 bg-[#3DFF6F] overflow-hidden">
              <span className="absolute left-0 top-0 h-full w-0 bg-[#3DFF6F] transition-all duration-300 group-hover:w-full" />
            </span>

            {/* TEXT */}
            <span className="transition-colors duration-300 group-hover:text-[#3DFF6F]">
              View More
            </span>
          </a>

        </div>

        {/* CARD 2 */}
        <div className="border-r border-white/5 px-14 py-16 bg-white/[0.02]">
          <img src={iconfr} alt="icon" className="text-[#3DFF6F] text-5xl mb-8" />

          <h3
            className="
              font-anton 
              text-[42px] 
              leading-tight 
              mb-6 
              uppercase
              text-transparent
              [-webkit-text-stroke:1.5px_#ffffff]
              transition-all
              duration-300
              hover:text-white
            "
          >
            Indie <br /> Publishing
          </h3>


          <p className="text-white/60 leading-relaxed mb-8">
            Take your game to the next level with our game publishing services.
            We provide comprehensive support and guidance.
          </p>

          <a
            href="#"
            className="group inline-flex items-center gap-4 text-sm uppercase tracking-widest text-white font-semibold"
          >
            {/* LINE */}
            <span className="relative block h-[1px] w-10 bg-[#3DFF6F] overflow-hidden">
              <span className="absolute left-0 top-0 h-full w-0 bg-[#3DFF6F] transition-all duration-300 group-hover:w-full" />
            </span>

            {/* TEXT */}
            <span className="transition-colors duration-300 group-hover:text-[#3DFF6F]">
              View More
            </span>
          </a>

        </div>

        {/* CARD 3 */}
        <div className="px-14 py-16">
          <img src={iconfg} alt="icon" className="text-[#3DFF6F] text-5xl mb-8" />

            <h3
              className="
                font-anton 
                text-[42px] 
                leading-tight 
                mb-6 
                uppercase
                text-transparent
                [-webkit-text-stroke:1.5px_#ffffff]
                transition-all
                duration-300
                hover:text-white
              "
            >
              3D Game <br /> Design & Arc
            </h3>


          <p className="text-white/60 leading-relaxed mb-8">
            Build and engage with your gaming community through our community
            management services.
          </p>

           <a
            href="#"
            className="group inline-flex items-center gap-4 text-sm uppercase tracking-widest text-white font-semibold"
          >
            {/* LINE */}
            <span className="relative block h-[1px] w-10 bg-[#3DFF6F] overflow-hidden">
              <span className="absolute left-0 top-0 h-full w-0 bg-[#3DFF6F] transition-all duration-300 group-hover:w-full" />
            </span>

            {/* TEXT */}
            <span className="transition-colors duration-300 group-hover:text-[#3DFF6F]">
              View More
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Section1;
