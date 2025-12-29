import React, { useState } from "react";

// IMPORT LOCAL IMAGES
import team1 from "../assets/h3-team-01.png";
import team2 from "../assets/h3-team-02.png";
import team3 from "../assets/h3-team-03.png";
import team4 from "../assets/h3-team-04.png";
import team5 from "../assets/h3-team-05.png";

const mentors = [
  {
    name: "Matey Black",
    role: "CREATIVE DESIGNER",
    image: team1,
  },
  {
    name: "Christian Grant",
    role: "DESIGN DIRECTOR",
    image: team2,
  },
  {
    name: "Michel Larson",
    role: "DESIGN DIRECTOR",
    image: team3,
  },
  {
    name: "Mark Peterson",
    role: "PRODUCT DESIGNER",
    image: team4,
  },
  {
    name: "Alex Turner",
    role: "MOTION DESIGNER",
    image: team5,
  },
];

export default function MentorsSection() {
  const [active, setActive] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <section className="relative bg-black py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-12 relative">

        {/* IMAGE FOLLOW CURSOR */}
        {active && (
          <img
            src={active.image}
            alt={active.name}
            className="pointer-events-none fixed z-50 w-[300px] rounded-md shadow-2xl transition-opacity duration-200"
            style={{
              top: pos.y + 24,
              left: pos.x + 24,
            }}
          />
        )}

        {/* LIST */}
        <div className="divide-y divide-white/10">
          {mentors.map((m, i) => (
            <div
              key={i}
              onMouseEnter={() => setActive(m)}
              onMouseLeave={() => setActive(null)}
              onMouseMove={(e) =>
                setPos({ x: e.clientX, y: e.clientY })
              }
              className="flex items-center justify-between py-12 cursor-pointer group"
            >
              {/* NAME + ROLE */}
              <div className="flex items-baseline gap-6">
                <h3 className="text-white text-[56px] font-bold tracking-tight group-hover:text-[#3DFF6F] transition">
                  {m.name}
                </h3>
                <span className="text-white/60 text-sm uppercase tracking-widest">
                  / {m.role}
                </span>
              </div>

              {/* VIEW MORE */}
              <span className="text-white/40 uppercase text-sm tracking-widest group-hover:text-white transition">
                ↗ View more
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
