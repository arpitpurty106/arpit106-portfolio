import React from "react";

import { FaMicrosoft, FaHackerrank } from "react-icons/fa";
import { SiUipath } from "react-icons/si";

const certificates = [
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "Mar 2026",
    link: "https://www.hackerrank.com/certificates/iframe/6009767f19c6",
    icon: <FaHackerrank className="text-5xl text-green-500" />,
  },
  {
    title: "Agentic AI Bootcamp Season 3",
    issuer: "UiPath",
    date: "Jan 2026",
    link: "https://www.linkedin.com/in/arpit-purty-0b2299277/overlay/Certifications/404332996/treasury/?profileId=ACoAAEN-3kYBHcHVRUGXQZqO-4sW5mOjrHRHI4A",
    icon: <SiUipath className="text-5xl text-orange-500" />,
  },
  {
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft",
    date: "Jun 2025",
    link: "https://www.linkedin.com/learning/certificates/7a0d4f38fde17702e19010843cb53e0edcd0e0784d70221070e0fbf1f0ccc70a?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3B7kNOX9lDTXOSC%2BQDL%2FTreQ%3D%3D",
    icon: <FaMicrosoft className="text-5xl text-blue-500" />,
  },
];

const Certificate = () => {
  return (
    <section
      id="Certificates"
      className="text-white px-6 md:px-20 py-20"
    >
      <h1 className="text-4xl font-bold text-left mb-25">
        Licenses & Certifications
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-[#1b2440] border border-[#465697]
            rounded-2xl p-8 text-center
            hover:-translate-y-2 transition duration-300"
          >
            <div className="flex justify-center mb-5">
              {cert.icon}
            </div>

            <h2 className="text-xl font-semibold mb-2">
              {cert.title}
            </h2>

            <p className="text-gray-300">
              {cert.issuer}
            </p>

            <p className="text-gray-400 mb-5">
              {cert.date}
            </p>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#465697] hover:bg-[#5d72c3]
              px-5 py-2 rounded-full inline-block"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificate;