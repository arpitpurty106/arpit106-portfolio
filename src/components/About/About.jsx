import React from 'react';
import AboutImg from "../../assets/doodle.png";
import { IoArrowForward } from 'react-icons/io5';

const About = () => {
  return (
    <section
      id="About"
      className="text-white flex flex-col items-center justify-center
      px-6 md:px-20 py-16"
    >

      <div
        className="w-full max-w-6xl bg-[#0c0f1d]
        rounded-3xl p-8 md:p-14 shadow-2xl"
      >

        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-left tracking-tight">
          Overview
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed mb-12 max-w-4xl">
          I’m an engineering student at Kalinga Institute of Industrial Technology, 
          passionate about building innovative tech solutions that bridge the gap between ideas and impact. 
          My core interests lie in software development, data structures & algorithms, and emerging technologies.<br /><br />

          Driven by curiosity and a growth mindset, I love experimenting with new tools, optimizing systems, 
          and contributing to projects that solve real-world challenges. Whether it’s designing efficient code, 
          developing scalable systems, or analyzing data for insights, I aim to bring creativity and precision together.<br /><br />

          I believe in learning fast, collaborating smart, and building what matters.🚀

        </p>

        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* Image Section */}
          <div className="flex justify-center md:w-1/2">

            <div
              className="bg-linear-to-br from-[#465697] to-[#7c8cff]
              p-2 rounded-[40%] shadow-2xl hover:scale-105 duration-500"
            >
              <img
                className="w-72 md:w-96 rounded-[40%] object-cover"
                src={AboutImg}
                alt="About"
              />
            </div>

          </div>

          {/* Content Section */}
          <div className="md:w-1/2">

            <div className="space-y-8">

              <div
                className="flex items-start gap-4 bg-[#12182b]
                p-4 rounded-2xl hover:bg-[#1a2238]
                transition-all duration-300"
              >
                <IoArrowForward
                  size={28}
                  className="text-[#7c8cff] mt-1"
                />

                <div>
                  <h1 className="text-xl md:text-2xl font-semibold">
                    Frontend Developer
                  </h1>

                  <p className="text-gray-300 mt-2 leading-relaxed">
                    Building responsive and interactive websites using
                    React.js and Tailwind CSS.
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 bg-[#12182b]
                p-4 rounded-2xl hover:bg-[#1a2238]
                transition-all duration-300"
              >
                <IoArrowForward
                  size={28}
                  className="text-[#7c8cff] mt-1"
                />

                <div>
                  <h1 className="text-xl md:text-2xl font-semibold">
                    Backend Developer
                  </h1>

                  <p className="text-gray-300 mt-2 leading-relaxed">
                    Learning backend technologies like Node.js,
                    Express.js, and REST APIs.
                  </p>
                </div>
              </div>

              <div
                className="flex items-start gap-4 bg-[#12182b]
                p-4 rounded-2xl hover:bg-[#1a2238]
                transition-all duration-300"
              >
                <IoArrowForward
                  size={28}
                  className="text-[#7c8cff] mt-1"
                />

                <div>
                  <h1 className="text-xl md:text-2xl font-semibold">
                    Database Developer
                  </h1>

                  <p className="text-gray-300 mt-2 leading-relaxed">
                    Working with MySQL to build scalable
                    applications.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;