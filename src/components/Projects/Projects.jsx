
import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  return (
    <section id="Projects" className="py-20 px-6 md:px-20 text-white">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          My Projects
        </h2>

        <p className="text-gray-400 mb-10">
          Some of the projects I've built while exploring technology.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-7 hover:border-blue-500 transition-all duration-300">

            <p className="text-blue-400 text-sm mb-4">
              DATA ENGINEERING & ANALYTICS
            </p>

            <h3 className="text-2xl font-bold mb-4">
              AdSync
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6">
              An end-to-end advertising analytics platform featuring
              automated ETL workflows, SQL data warehousing, data quality
              checks, campaign performance analytics and an interactive
              Streamlit dashboard.
            </p>

            <div className="flex flex-wrap gap-2 mb-7">
              {['Python', 'SQL', 'Apache Airflow', 'Streamlit', 'Pandas', 'Plotly'].map((tech) => (
                <span key={tech} className="text-xs px-3 py-2 rounded-full bg-gray-800 text-blue-300">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-6">

              <a
                href="https://github.com/arpitpurty106/AdSync"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-400"
              >
                <FaGithub /> GitHub
              </a>

              <a
                href="https://adsync-arpitpurty.streamlit.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
