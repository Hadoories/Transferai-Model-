import React, { useState } from "react";
import { Link } from "react-router-dom";
import group3 from "../assets/images/Group-3.png";
import uploadIcon from "../assets/images/upload-icon.png";
import viewIcon from "../assets/images/view-icon.png";
import databaseIcon from "../assets/images/database-icon.png";
import Footer from "../components/footer";

function Landing() {
  const [showHowTo, setShowHowTo] = useState(false);
  return (
    <div className="h-screen relative">
      <div className="flex flex-col lg:flex-row">
        <div className="mt-20 header-column flex flex-col justify-center pb-0 pt-10 px-0 lg:py-16 sm:px-20">
          <div className="header lg:w-full px-10 sm:px-0">
            <h1 className="font-bold text-3xl lg:text-6xl my-6">
              Upload your sherd, Find your pattern
            </h1>
            <p className="my-8 lg:w-4/5">
              Welcome to transferware.ai! Our tool was designed to be used by
              anyone, not just archaeologists. Simply upload an image of your
              sherd or plate and our model will provide the top matches for you.
            </p>
            <Link to="/uploadPage">
              <button className="bg-black font-semibold text-white p-4 px-14 rounded-lg rounded-bl-none">
                Use tool
              </button>
            </Link>
            <button
              className="ml-4 border border-gray-300 font-semibold p-4 px-6 rounded-lg"
              onClick={() => setShowHowTo(true)}
            >
              How to Use
            </button>
          </div>
          <div className="flex flex-row space-x-5 sm:space-x-10 my-20 font-semibold text-xs px-8 sm:px-0">
            <span className="flex flex-row items-center">
              <img
                src={uploadIcon}
                className="h-[20px] px-5"
                alt="upload-icon"
              />
              Upload sherd
            </span>
            <span className="flex flex-row items-center">
              <img src={viewIcon} className="h-[20px] px-5" alt="view-icon" />
              view 10 closest matches
            </span>
            <span className="flex flex-row items-center">
              <img
                src={databaseIcon}
                className="h-[20px] px-5"
                alt="database-icon"
              />
              get info from our database
            </span>
          </div>
        </div>
        <div className="flex flex-col justify-end items-end w-full lg:h-screen">
          <img src={group3} className="w-full" />
        </div>
      </div>
      <Footer />

      {showHowTo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-11/12 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">How to Use Transferware.ai</h2>
              <button
                aria-label="Close"
                className="text-gray-500 hover:text-black"
                onClick={() => setShowHowTo(false)}
              >
                ×
              </button>
            </div>
            <ol className="list-decimal pl-6 space-y-2 text-sm">
              <li>
                Click <span className="font-semibold">Use tool</span> to go to the upload page.
              </li>
              <li>
                Upload your sherd image or paste a URL of a transferware photo.
              </li>
              <li>
                Select the pattern type from the dropdown (whole, border, or center).
              </li>
              <li>
                Click <span className="font-semibold">Submit</span> to see your top 10 matches.
              </li>
              <li>
                View detailed information and patterns in our database.
              </li>
            </ol>
            <div className="mt-6 text-right">
              <button
                className="bg-black text-white font-semibold px-4 py-2 rounded-md"
                onClick={() => setShowHowTo(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Landing;
