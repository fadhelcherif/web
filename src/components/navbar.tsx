"use client";

import React from "react";
import { MdOutlineLocationOn, MdWbSunny, MdMyLocation } from "react-icons/md";
import SearchBox from "@/components/searchbox";

type Props = {
  location?: string;
};

export default function Navbar({ location }: Props) {
  return (
    <nav className="shadow-sm sticky top-0 left-0 z-50 bg-white">
      <div className="h-[100px] w-full flex justify-between items-center max-w-7xl px-3 mx-auto"> {/* Augmenté la hauteur */}
        {/* --- Left section --- */}
        <div className="flex items-center gap-4">
          <h2 className="text-gray-500 text-3xl font-semibold">Weather</h2>
          <p>
          <MdWbSunny
            className="text-[40px] mt-1" // Augmenté la taille du soleil
            style={{ color: "#facc15" }}
          />
          </p>
        </div>

        {/* --- Right section --- */}
        <section className="flex gap-2 items-center">
          <MdMyLocation className="text-3xl text-gray-400 hover:opacity-80 cursor-pointer" />
          <MdOutlineLocationOn className="text-3xl text-gray-700" />
          <p className="text-slate-900/80 text-sm capitalize">
            {location || "Tunisia"}
          </p>

          <div className="ml-2">
            <SearchBox />
          </div>
        </section>
      </div>
    </nav>
  );
}