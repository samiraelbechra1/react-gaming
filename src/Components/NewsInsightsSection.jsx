import React from "react";

import img1 from "../assets/h03-blog3.png";
import img2 from "../assets/h03-blog2.png";
import img3 from "../assets/h03-blog1.png";

const posts = [
  {
    image: img1,
    date: "22",
    month: "DECEMBER",
    categories: ["ESPORTS", "MAROC"],
    title: "DELIVERING WHAT CONSUMERS REALLY VALUE",
  },
  {
    image: img2,
    date: "22",
    month: "DECEMBER",
    categories: ["ESPORTS", "MAROC"],
    title: "ITS OK IF YOU THINK ABOUT MORE & MORE DESIGN",
  },
  {
    image: img3,
    date: "22",
    month: "DECEMBER",
    categories: ["ESPORTS", "MAROC"],
    title: "IT WILL BE OK WITH YOUR HAPPY & SHINE BUSINESS",
  },
];

export default function NewsInsightsSection() {
  return (
    <section className="relative bg-black py-32">
      <div className="mx-auto max-w-[1400px] px-12">

        {/* TITLE */}
        <h2 className="text-center text-white text-[64px] font-bold tracking-tight mb-20">
          NEWS & <span className="text-[#3DFF6F]">INSIGHTS</span>
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">

              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* DATE */}
                <div className="absolute top-6 left-6 bg-[#3DFF6F] text-black px-4 py-3 text-center font-bold">
                  <div className="text-xl leading-none">{post.date}</div>
                  <div className="text-xs tracking-widest">{post.month}</div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="pt-8 space-y-4">

                {/* CATEGORIES */}
                <div className="flex items-center gap-3 text-sm tracking-widest text-white/70">
                  {post.categories.map((cat, idx) => (
                    <span key={idx} className="flex items-center gap-2">
                      <span className="w-6 h-[1px] bg-[#3DFF6F]" />
                      {cat}
                    </span>
                  ))}
                </div>

                {/* TITLE */}
                <h3 className="text-white text-[22px] font-bold leading-snug group-hover:text-[#3DFF6F] transition">
                  {post.title}
                </h3>

                {/* READ MORE */}
                <span className="inline-flex items-center gap-2 text-[#3DFF6F] text-sm tracking-widest uppercase">
                  Read more <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
