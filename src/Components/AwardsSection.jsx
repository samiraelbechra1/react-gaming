import React from "react";
import award1 from "../assets/award1.svg";
import award2 from "../assets/award2.svg";
import award3 from "../assets/award3.svg";
import award4 from "../assets/award4.svg";
import award5 from "../assets/award5.svg";
import award6 from "../assets/award6.svg";
import award7 from "../assets/award7.svg";

function AwardsSection() {
  return (
    <section className="bg-black py-5">
      <div className="mx-auto max-w-[1400px] px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 border border-white/10">
          {/* TITLE CELL */}
          <div className="h-[240px] flex items-center justify-center border border-white/10">
            <h2 className="font-anton text-white text-[48px] leading-none uppercase text-left">
              Awards For <br /> Our Work
            </h2>
          </div>

          {/* ICON CELLS (hover shows text) */}
          <AwardItem
            img={award1}
            year="2024"
            title="Best Game Design"
            subtitle="Team Award"
          />
          <AwardItem img={award2} year="2023" title="Game of the Year" subtitle="Nominee" />
          <AwardItem img={award3} year="2022" title="Best UI Design" subtitle="Award" />
          <AwardItem img={award4} year="2024" title="Top Studio" subtitle="Winner" />
          <AwardItem img={award5} year="2021" title="Best Indie" subtitle="Award" />
          <AwardItem img={award6} year="2020" title="Best Gameplay" subtitle="Award" />
          <AwardItem img={award7} year="2024" title="Best Innovation" subtitle="Award" />
        </div>
      </div>
    </section>
  );
}

function AwardItem({ img, year, title, subtitle }) {
  return (
    <div className="relative h-[240px] flex items-center justify-center border border-white/10 overflow-hidden group hover:bg-white/[0.02] transition">
      {/* ICON */}
      <img
        src={img}
        alt="Award"
        className="w-16 transition-all duration-300 group-hover:opacity-0 group-hover:scale-75"
      />

      {/* HOVER TEXT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
        <span className="text-[#3DFF6F] text-sm mb-2">{year}</span>
        <span className="text-white text-sm font-semibold uppercase">{title}</span>
        <span className="text-white text-sm font-semibold uppercase">{subtitle}</span>
      </div>
    </div>
  );
}

export default AwardsSection;
