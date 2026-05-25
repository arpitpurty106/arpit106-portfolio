import React from 'react';
import { MdOutlineEmail } from 'react-icons/md';
import { CiLinkedin, CiPhone } from 'react-icons/ci';
import { FaGithub } from 'react-icons/fa';
import { IoCallSharp } from 'react-icons/io5';

const Footer = () => {
  return (
    <footer
      id="Footer"
      className="bg-[#465697] text-white px-6 md:px-20 py-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Left Section */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold">
            Contact
          </h1>

          <p className="mt-3 text-sm md:text-xl text-gray-200">
            Feel free to reach out anytime.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6">
          
          {/* Email */}
          <a
            href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition duration-300 transform hover:scale-110">
            <MdOutlineEmail size={32} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/arpit-purty-0b2299277/?skipRedirect=true"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition duration-300 transform hover:scale-110"
          >
            <CiLinkedin size={36} />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/arpitpurty106"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition duration-300 transform hover:scale-110"
          >
            <FaGithub size={32} />
          </a>
          <a
            href="tel:+91 8709504089"
            className="hover:text-yellow-300 transition duration-300 transform hover:scale-110"
          >
            <IoCallSharp size={28} />
          </a>

        </div>
      </div>

      {/* Bottom Text */}
      <div className="border-t border-gray-300 mt-10 pt-5 text-center text-sm text-gray-200">
        © 2026 Arpit Purty. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;