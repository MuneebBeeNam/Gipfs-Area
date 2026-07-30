import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-800 w-full h-15 text-white px-10 py-5 flex justify-between">
      <div className="font-bold text-xl">GifArea</div>
      <div className="underline text-xl">
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
