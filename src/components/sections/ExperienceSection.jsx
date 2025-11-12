import { Briefcase } from "lucide-react";
import { experiences } from "../../data/portfolioData";

const ExperienceSection = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
      <Briefcase className="inline-block mr-2" size={24} />
      Professional Journey (LinkedIn-Style Tree)
    </h2>
    <div className="relative pl-6 md:pl-10">
      <div className="absolute left-3 md:left-5 top-0 bottom-0 w-0.5 dark:bg-gray-700 bg-gray-300"></div>
      {experiences.map((exp, index) => (
        <div key={index} className="mb-12 relative">
          <div className="absolute -left-3 md:-left-5 top-1 w-6 h-6 rounded-full dark:bg-blue-400 bg-blue-600 border-4 dark:border-gray-950 border-white z-10"></div>
          <div className="ml-6 md:ml-8 p-6 dark:bg-gray-900 bg-white rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.01] dark:border-gray-700 border border-gray-200">
            <h3 className="text-2xl font-semibold dark:text-white text-gray-900">
              <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 dark:hover:text-blue-400 transition duration-200">
                {exp.company}
              </a>
            </h3>
            <p className="text-sm dark:text-gray-400 text-gray-600 italic mb-2">{exp.years}</p>
            <p className="text-lg font-medium dark:text-blue-400 text-blue-600 mb-4">{exp.role}</p>

            <div className="mb-4">
              <p className="text-sm font-semibold dark:text-gray-300 text-gray-700 mb-2">Tools & Technologies:</p>
              <div className="flex flex-wrap gap-2">
                {exp.tools.map((tool, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-mono rounded-full dark:bg-gray-800 bg-gray-100 dark:text-gray-300 text-gray-700 shadow-sm border dark:border-gray-700 border-gray-300 opacity-90">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <ul className="list-disc pl-5 space-y-2 dark:text-gray-300 text-gray-700">
              {exp.description.map((desc, i) => (
                <li key={i} className="text-sm">{desc}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ExperienceSection;
