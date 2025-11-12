import React, { useState } from "react";
import { Github, Zap } from "lucide-react";
import ToolBox from "./ToolBox";

const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardStyle = { transition: 'transform 0.3s ease, box-shadow 0.3s ease' };

  return (
    <div
      className="p-6 border rounded-xl shadow-lg transition-all duration-300 ease-in-out cursor-pointer group dark:bg-gray-900 dark:hover:bg-gray-800 dark:border-gray-700 bg-white hover:bg-gray-50 border-gray-200 overflow-hidden relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={cardStyle}
    >
      <div
        className={`absolute inset-0 bg-cover bg-center rounded-xl transition-opacity duration-500`}
        style={{ backgroundImage: `url(${project.imagePlaceholder})`, opacity: isHovered ? 0.2 : 0 }}
      ></div>

      <div className={`relative z-10 transition-opacity duration-300 ${isHovered ? 'opacity-90' : 'opacity-100 dark:text-gray-100 text-gray-900'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold dark:text-blue-400 text-blue-600">{project.name}</h3>
          <div className="flex space-x-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="dark:text-gray-400 hover:dark:text-white transition duration-200" title="GitHub Source">
              <Github size={20} />
            </a>
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="dark:text-gray-400 hover:dark:text-white transition duration-200" title="Live Demo">
              <Zap size={20} />
            </a>
          </div>
        </div>
        <p className="mb-4 text-sm dark:text-gray-300 text-gray-600">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tools.map((tool, index) => (
            <ToolBox key={index} name={tool} color="bg-teal-500" />
          ))}
        </div>
      </div>
      {isHovered && (
        <div className="absolute inset-0 flex items-center justify-center text-center text-white font-bold backdrop-blur-sm bg-black bg-opacity-40 rounded-xl z-20">
          <p>Project Visuals: Image Placeholder</p>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
