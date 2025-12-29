import thumb from "../assets/h3-video-img.png";
import group from "../assets/h3-client-group-01.png";
import React, { useState } from "react";

function PlayReelSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative bg-black overflow-hidden py-32">

      {/* ================= STYLE (IMPORTANT) ================= */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      {/* ===================================================== */}

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative mx-auto max-w-[1400px] px-12">

        {/* ARC */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div className="w-[900px] h-[450px] border border-[#3DFF6F]/40 rounded-full translate-y-[150px]" />
        </div>

        <p className="text-center text-white/60 uppercase tracking-widest text-sm mb-16">
          See full video with our works
        </p>

        {/* PLAY REEL */}
        <div
          className="relative max-w-[1100px] mx-auto group cursor-pointer"
          onClick={() => setOpen(true)}
        >
          <img src={thumb} alt="Play Reel" className="w-full rounded-md" />

          {/* PLAY BUTTON */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center transition group-hover:scale-110">
              <div className="w-0 h-0 border-l-[14px] border-l-black border-y-[10px] border-y-transparent ml-1" />
            </div>
          </div>

          {/* PLAY TEXT */}
          <span className="absolute left-0 top-1/2 -translate-y-1/2 text-white text-[72px] font-anton tracking-widest -translate-x-full group-hover:translate-x-6 transition-all duration-500">
            PLAY
          </span>

          {/* REEL TEXT */}
          <span className="absolute right-0 top-1/2 -translate-y-1/2 text-transparent text-[72px] font-anton tracking-widest [-webkit-text-stroke:2px_white] translate-x-full group-hover:-translate-x-6 transition-all duration-500">
            REEL
          </span>
        </div>

        {/* CENTER TEXT */}
        <div className="mt-14 flex flex-col items-center gap-4">
          <img src={group} alt="Users" className="h-8" />
          <p className="text-white/80 uppercase tracking-wide text-center max-w-[800px]">
            User Interface, User Experience, Product Design, Branding, Motion Design.
          </p>
        </div>
      </div>
      {/* ================= END MAIN CONTENT ================= */}


     {/* ================= MENTORS TEXT (ABOVE MARQUEE) ================= */}
        <div className="relative">

        {/*  MENTORS */}
        <div className="absolute -bottom-50 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <span className="font-anton text-[180px] tracking-widest text-white/10">
            MENTORS
            </span>
        </div>

        {/* ================= GREEN MARQUEE ================= */}
        <div className="relative bg-[#3DFF6F] py-8 overflow-hidden z-10">

            {/* fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-20" />

            <div
            className="flex whitespace-nowrap gap-16"
            style={{
                animation: "marquee 20s linear infinite",
                width: "max-content",
            }}
            >
            {[
                "WARZONE",
                "MINECRAFT",
                "THE WITCHER 3",
                "WARZONE",
                "MINECRAFT",
                "THE WITCHER 3",
            ].map((item, i) => (
                <div key={i} className="flex items-center gap-8">
                <span className="text-black font-anton text-[72px] tracking-widest">
                    {item}
                </span>
                <span className="w-3 h-3 rounded-full bg-black/40" />
                </div>
            ))}
            </div>
        </div>
        </div>


      {/* ================= VIDEO MODAL ================= */}
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            className="absolute top-8 right-10 text-white text-4xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <div className="w-full max-w-[900px] aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/vvNwlRLjLkU?autoplay=1"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
      {/* ================= END MODAL ================= */}

    </section>
  );
}

export default PlayReelSection;
