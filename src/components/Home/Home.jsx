import React from 'react';
import avatarImg from "../../assets/profile.png";
import TextChange from '../TextChange';

const Home = () => {
  return (
    <div className="text-white flex flex-col-reverse md:flex-row w-full justify-between items-center p-10 md:p-20">

      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-3xl md:text-6xl font-bold leading-normal tracking-tighter">
          <TextChange />
        </h1>

        <p className="text-sm md:text-2xl tracking-tight mt-4">
          Engineering Student at KIIT | Aspiring Software Developer |
          Passionate About DSA and WebDev | Building the Future,
          One Line of Code at a Time
        </p>

        <button
          className="mt-5 md:mt-10 text-white py-2 px-4 text-sm md:text-lg
          hover:opacity-85 duration-300 hover:scale-105 font-semibold
          rounded-3xl bg-[#465697]"
        >
          Contact Me
        </button>
      </div>

      <div className="flex justify-center md:justify-end md:w-1/2 mt-10 md:mt-0">
        <img
          className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-[#465697] shadow-xl"
          src={avatarImg}
          alt="Arpit"
        />
      </div>

    </div>
  );
};

export default Home;