import { GraduationCap, Users } from "lucide-react";
import { educationData } from "../../data/portfolioData";

const EducationSection = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
      <GraduationCap className="inline-block mr-2" size={24} />
      Academic Background (Tree View)
    </h2>

    <div className="relative pl-6 md:pl-10">
      <div className="absolute left-3 md:left-5 top-0 bottom-0 w-0.5 dark:bg-gray-700 bg-gray-300"></div>

      {educationData.map((edu, index) => (
        <div key={index} className="mb-12 relative">
          <div className="absolute -left-3 md:-left-5 top-1 w-6 h-6 rounded-full dark:bg-green-400 bg-green-600 border-4 dark:border-gray-950 border-white z-10 flex items-center justify-center">
            <Users size={12} className="text-white"/>
          </div>

          <div className="ml-6 md:ml-8 p-6 dark:bg-gray-900 bg-white rounded-xl shadow-lg transition duration-300 transform hover:scale-[1.01] dark:border-gray-700 border border-gray-200">
            <h3 className="text-2xl font-semibold dark:text-white text-gray-900">
              <a href={edu.link} target="_blank" rel="noopener noreferrer" className="hover:text-green-500 dark:hover:text-green-400 transition duration-200">
                {edu.institution}
              </a>
            </h3>
            <p className="text-sm dark:text-gray-400 text-gray-600 italic mb-2">{edu.years}</p>
            <p className="text-lg font-medium dark:text-green-400 text-green-600 mb-4">{edu.degree}</p>

            <ul className="list-disc pl-5 space-y-2 dark:text-gray-300 text-gray-700">
              {edu.description.map((desc, i) => (
                <li key={i} className="text-sm">{desc}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default EducationSection;
