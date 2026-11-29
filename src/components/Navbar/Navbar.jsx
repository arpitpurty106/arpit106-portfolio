
import React, { useState } from 'react';
import { RiCloseLine, RiMenu2Line } from '@remixicon/react';

const Navbar = () => {
  const [menu, openMenu] = useState(false);

  const closeMenu = () => openMenu(false);

  return (
    <nav className="flex flex-wrap justify-between md:items-center text-white px-10 pt-6 md:px-20">

      {/* Logo */}
      <span className="text-3xl md:text-4xl font-bold tracking-wide">
        Portfolio
      </span>

      {/* Navigation Links */}
      <ul
        className={`${
          menu ? "block" : "hidden"
        } mx-24 py-2 mt-4 font-semibold md:mt-5 bg-black px-2 rounded-xl bg-opacity-30
        md:border-none text-center md:bg-transparent md:static md:mx-0 md:flex gap-6`}
      >

        <a href="#About" onClick={closeMenu}>
          <li className="text-md transition-all duration-300 p-1 md:p-0 hover:text-blue-400">
            About
          </li>
        </a>

        <a href="#Experience" onClick={closeMenu}>
          <li className="text-md transition-all duration-300 p-1 md:p-0 hover:text-blue-400">
            Experience
          </li>
        </a>

        <a href="#Projects" onClick={closeMenu}>
          <li className="text-md transition-all duration-300 p-1 md:p-0 hover:text-blue-400">
            Projects
          </li>
        </a>

        <a href="#Footer" onClick={closeMenu}>
          <li className="text-md transition-all duration-300 p-1 md:p-0 hover:text-blue-400">
            Contact
          </li>
        </a>

      </ul>

      {/* Mobile Menu Toggle */}
      {menu ? (
        <RiCloseLine
          size={30}
          className="md:hidden absolute right-10 top-6 cursor-pointer"
          onClick={closeMenu}
        />
      ) : (
        <RiMenu2Line
          size={30}
          className="md:hidden absolute right-10 top-6 cursor-pointer"
          onClick={() => openMenu(true)}
        />
      )}

    </nav>
  );
};

export default Navbar;
