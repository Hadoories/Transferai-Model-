
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [modelChoice, setModelChoice] = useState(() => {
    return localStorage.getItem("selectedModel") || "model_a";
  });

  useEffect(() => {
    localStorage.setItem("selectedModel", modelChoice);
  }, [modelChoice]);

  return (
    <div className="flex flex-row items-center justify-between bg-white shadow-md w-full z-10 fixed py-3 px-6 lg:px-8" id={"navbar"}>
      <Link to={"/"} className="text-lg md:text-2xl md:ml-12 font-semibold">
        Transferware.<span className="text-blue-500">ai</span>
      </Link>
      <ul className="flex font-semibold space-x-2 sm:space-x-8 sm:text-lg items-center">
        <li className="hover:text-blue-500">
          <Link to="/">Home</Link>
        </li>
        <li className="hover:text-blue-500">
          <Link to="/about">About</Link>
        </li>
        <li className="hover:text-blue-500">
          <Link to="/uploadPage">Upload</Link>
        </li>
        <li>
          <select
            value={modelChoice}
            onChange={(e) => setModelChoice(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
            title="Select AI Model"
          >
            <option value="model_a">Model A (Full Scene)</option>
            <option value="model_b">Model B (Fragment Detection)</option>
            <option value="model_c">Model C (Restoration Aid)</option>
          </select>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
