import React, { useState } from "react";

import icon1 from "../assets/h3-counter-icon-01.png";
import icon2 from "../assets/h3-counter-icon-02.png";
import icon3 from "../assets/h3-counter-icon-03.png";
import icon4 from "../assets/h3-counter-icon-04.png";

const counters = [
  { icon: icon1, value: "150", label: "GLOBAL LEADERS" },
  { icon: icon2, value: "10K", label: "PROJECTS DONE" },
  { icon: icon3, value: "90", label: "WORLDWIDE BASE" },
  { icon: icon4, value: "100K", label: "HAPPY USERS" },
];

export default function CountersSection() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative bg-black py-32">
      <div className="mx-auto max-w-[1400px] px-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 text-center">
          {counters.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-6"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {/* ICON */}
              <img
                src={item.icon}
                alt={item.label}
                className="w-14 h-14 transition-transform duration-500 ease-out"
                style={{
                  transform:
                    active === i
                      ? "rotateY(180deg) translateY(-6px) scale(1.15)"
                      : "rotateY(0deg) translateY(0) scale(1)",
                }}
              />

              {/* NUMBER */}
              <span className="text-[72px] font-anton text-transparent [-webkit-text-stroke:1px_#3DFF6F]">
                {item.value}
              </span>

              {/* LABEL */}
              <span className="text-white/80 text-sm tracking-widest uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
