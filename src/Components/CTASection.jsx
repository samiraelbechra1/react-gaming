import React from "react";
import bg from "../assets/h3-subcribe-bg.png";
import innerImg from "../assets/h3-subscribe-img.png";

export default function CTASection() {
  return (
    <section
      className="relative py-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative mx-auto max-w-[1400px] px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* BLACK CARD */}
          <div className="bg-black flex overflow-hidden">

            {/* IMAGE (LEFT – TALL) */}
            <div className="w-[45%]">
              <img
                src={innerImg}
                alt="Subscribe"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT (RIGHT) */}
            <div className=" p-10 flex flex-col justify-center gap-6">

              {/* TITLE */}
              <h3 className="text-white text-[40px] font-bold leading-tight">
                IN THE 
                <span className="text-[#3DFF6F]"> KNOW</span>
              </h3>

              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                join 200k+ other subscriber and get the major announcements from
                us straight in your inbox.
              </p>

              {/* INPUT */}
              <div className="flex items-center border border-white/20">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 bg-transparent px-4 py-3 text-white outline-none text-sm"
                />
                <button className="flex items-center gap-2 px-4 py-3 text-[#3DFF6F] font-semibold text-sm">
                  SUBSCRIBE <span>↗</span>
                </button>
              </div>
            </div>
          </div>

          {/* WHITE CARD */}
          <div className="bg-white p-14 flex flex-col justify-center gap-6 w-[430px] ">
            <h3 className="text-[18px] font-bold leading-tight text-black max-w-md">
              INTERESTED IN MAKING MAGIC WITH US?
            </h3>

            <p className="text-black/70 text-sm">
              See our current open roles.
            </p>

            <button className="inline-flex items-center gap-2 bg-black text-[#3DFF6F] px-6 py-4 font-semibold text-sm w-fit">
              WORKING WITH US <span>→</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
