import { useEffect, useState } from "react";
import logo from "../assets/logo-white.svg";
import searchIcon from "../assets/search-icon.svg";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-10000
      flex items-center justify-between
      px-10 py-5 transition-all duration-300
      ${scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"}`}
    >
      {/* LOGO */}
      <img src={logo} alt="Logo" className="w-[120px]" />

      {/* MENU */}
      <ul className="hidden lg:flex items-center gap-10 text-sm font-semibold uppercase">
        {/* Home */}
        <li>
          <a href="#" className="text-green-400">
            Home
          </a>
        </li>

        {/* Pages */}
        <li className="relative group">
          <a href="#" className="text-white hover:text-green-400">
            Pages
          </a>

          <ul className="dropdown">
            <li><a href="#">About</a></li>
            <li><a href="#">Service</a></li>
          </ul>
        </li>

        {/* Projects */}
        <li className="relative group">
          <a href="#" className="text-white hover:text-green-400">
            Projects
          </a>

          <ul className="dropdown">
            <li><a href="#">Project</a></li>
            <li><a href="#">Project Details</a></li>
          </ul>
        </li>

        {/* Insights */}
        <li>
          <a href="#" className="text-white hover:text-green-400">
            Insights
          </a>
        </li>

        {/* Contact */}
        <li>
          <a href="#" className="text-white hover:text-green-400">
            Contact
          </a>
        </li>
      </ul>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <img src={searchIcon} alt="Search" className="w-5 cursor-pointer" />

        <button className="flex items-center gap-2 bg-green-400 text-black
          px-6 py-3 text-xs font-bold uppercase
          hover:bg-green-300 transition">
          Get Launcher →
        </button>
      </div>
    </nav>
  );
}
