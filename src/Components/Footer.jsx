import React from "react";
import logo from "../assets/logo-white.svg";
import icon from "../assets/h3-footer-icon.png";
import {
  FaFacebookF,
  FaTwitter,
  FaBehance,
  FaYoutube,
  FaGoogle,
} from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="relative bg-black text-white pt-32 overflow-hidden">

      {/* MAIN FOOTER */}
      <div className="mx-auto max-w-[1400px] px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 text-sm">

          {/* LEFT */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">London</h4>
            <a href="mailto:info@alvido.com" className="text-[#3DFF6F] block">
              info@alvido.com
            </a>
            <p>+123 456 7890 123</p>
            <p>
              3 Dufferin Street, London <br />
              EC1Y 8NA
            </p>
          </div>

          {/* CENTER */}
          <div className="text-center space-y-6">
            <img src={logo} alt="Alvido" className="mx-auto h-10" />

            <p className="text-white/70 max-w-sm mx-auto">
              We help organizations transform their impact
              by providing a comprehensive.
            </p>

            <div className="flex justify-center gap-6 text-xs font-semibold">
                {["PRIVACY POLICY", "TERMS OF USE"].map((item) => (
                    <a
                    key={item}
                    href="#"
                    className="relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#3DFF6F] after:transition-all after:duration-300 hover:after:w-full"
                    >
                    {item}
                    </a>
                ))}
            </div>
            <div className="flex justify-center gap-6 text-white/50 text-lg mt-4">
  <a className="hover:text-[#3DFF6F] transition cursor-pointer">
    <FaFacebookF />
  </a>
  <a className="hover:text-[#3DFF6F] transition cursor-pointer">
    <FaTwitter />
  </a>
  <a className="hover:text-[#3DFF6F] transition cursor-pointer">
    <FaBehance />
  </a>
  <a className="hover:text-[#3DFF6F] transition cursor-pointer">
    <FaYoutube />
  </a>
  <a className="hover:text-[#3DFF6F] transition cursor-pointer">
    <FaGoogle />
  </a>
</div>


            <div className="flex justify-center gap-6 text-white/50 text-lg">
              <i className="fab fa-facebook-f" />
              <i className="fab fa-twitter" />
              <i className="fab fa-behance" />
              <i className="fab fa-youtube" />
              <i className="fab fa-google" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4 text-right">
            <h4 className="text-lg font-bold">New-York</h4>
            <a href="mailto:info@alvido.com" className="text-[#3DFF6F] block">
              info@alvido.com
            </a>
            <p>+123 456 7890 123</p>
            <p>
              3 Dufferin Street, London <br />
              EC1Y 8NA
            </p>
          </div>

        </div>
      </div>

      {/* BOTTOM MARQUEE */}
      <div className="relative mt-24 border-t border-white/10 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee py-4 gap-12 text-xs text-[#3DFF6F] hover:[animation-play-state:paused]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <img src={icon} alt="" className="h-4" />
              <span>Copyright 2025 by Alvido – All rights reserved</span>
            </div>
          ))}
        </div>
      </div>

      {/* MARQUEE ANIMATION */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>

    </footer>
  );
}
