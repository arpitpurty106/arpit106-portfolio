import React from 'react';

import {
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaReact,
} from 'react-icons/fa';

import { SiRedis, SiMongodb } from 'react-icons/si';

import tataLogo from "../../assets/tata.png";
import gssocLogo from "../../assets/gssoc.png";

const Experience = () => {
  return (
    <section
      id="Experience"
      className="px-6 md:px-20 py-16 bg-[#0f172a]"
    >

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-14">
        Experience
      </h1>

      <div className="flex flex-col lg:flex-row gap-16 items-center justify-between">

        {/* Skills Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <FaHtml5 color="#E34F26" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <FaCss3 color="#1572B6" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <FaReact color="#61DAFB" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <FaJs color="#F7DF1E" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <FaFigma color="#F24E1E" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <SiMongodb color="#47A248" size={55} />
          </span>

          <span
            className="p-5 bg-[#111827] rounded-3xl shadow-lg
            hover:scale-110 hover:bg-[#1e293b]
            transition-all duration-300"
          >
            <SiRedis color="#FF4438" size={55} />
          </span>

        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-8">

          {/* GSSOC Experience */}
          <div
            className="bg-linear-to-br from-[#111827] to-[#1e293b]
            p-8 rounded-3xl shadow-2xl
            flex flex-col md:flex-row items-center gap-8
            hover:scale-[1.02] transition-all duration-300"
          >

            <img
              src={gssocLogo}
              alt="GSSOC"
              className="w-24 h-24 object-contain bg-white p-2 rounded-2xl"
            />

            <div className="text-white">

              <h2 className="text-2xl font-semibold">
                Open Source Contributor
              </h2>

              <p className="text-[#94a3b8] mt-1">
                GirlScript Summer of Code (GSSoC)
              </p>

              <p className="text-sm text-gray-400 mt-1">
                April 2026 - Present
              </p>

              <p className="text-sm text-gray-400">
                Remote
              </p>

              <ul className="mt-4 space-y-2 text-gray-300">
                <li>• Contributed to open-source projects</li>
                <li>• Fixed bugs and improved UI components</li>
                <li>• Collaborated with developers worldwide</li>
              </ul>

            </div>

          </div>

          {/* Tata Steel Internship */}
          <div
            className="bg-linear-to-br from-[#111827] to-[#1e293b]
            p-8 rounded-3xl shadow-2xl
            flex flex-col md:flex-row items-center gap-8
            hover:scale-[1.02] transition-all duration-300"
          >

            <img
              src={tataLogo}
              alt="Tata Steel"
              className="w-24 h-24 object-contain bg-white p-2 rounded-2xl"
            />

            <div className="text-white">

              <h2 className="text-2xl font-semibold">
                Intern
              </h2>

              <p className="text-[#94a3b8] mt-1">
                Tata Steel
              </p>

              <p className="text-sm text-gray-400 mt-1">
                May 2025 - June 2025
              </p>

              <p className="text-sm text-gray-400">
                Jamshedpur, Jharkhand, India 
              </p>

              <ul className="mt-4 space-y-2 text-gray-300">
                <li>• Worked on Internal Web Applications</li>
                <li>• Improved UI responsiveness using React.js</li>
                <li>• Collaborated with Senior Developers</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Experience;