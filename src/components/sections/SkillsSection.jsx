import { Code } from "lucide-react";
import { skillsData } from "../../data/portfolioData";

const SkillsSection = () => (
  <div className="space-y-12">
    <h2 className="text-3xl font-bold dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
      <Code className="inline-block mr-2" size={24} />
      Technical Arsenal
    </h2>

    {Object.entries(skillsData).map(([sectionTitle, data], index) => (
      <div key={index} className="space-y-6 p-6 dark:bg-gray-900 bg-white rounded-xl shadow-lg dark:border-gray-800 border border-gray-200">
        <h3 className="text-2xl font-bold dark:text-white text-gray-900 border-l-4 dark:border-blue-400 border-blue-600 pl-3">
          {sectionTitle}
        </h3>

        <div className="flex flex-wrap gap-3">
          {data.tools.map((tool, i) => (
            <div
              key={i}
              className={`flex items-center px-4 py-2 rounded-lg ${tool.color} dark:bg-opacity-30 bg-opacity-10 dark:text-white text-gray-900 border ${tool.color} border-opacity-30 transition duration-200 hover:shadow-lg hover:scale-[1.02]`}
            >
              <tool.icon size={16} className={`${tool.color.replace('bg-', 'text-')} mr-2`} />
              <span className="font-semibold text-sm">{tool.name}</span>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y dark:divide-gray-700 divide-gray-200">
            <thead className="dark:bg-gray-800 bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium dark:text-gray-300 text-gray-500 uppercase tracking-wider w-1/4 rounded-tl-lg">
                  Concept
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium dark:text-gray-300 text-gray-500 uppercase tracking-wider rounded-tr-lg">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-gray-800 divide-gray-200">
              {data.concepts.map((concept, i) => (
                <tr key={i} className="dark:hover:bg-gray-800 hover:bg-gray-50 transition duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold dark:text-blue-400 text-blue-600">
                    {concept.concept}
                  </td>
                  <td className="px-6 py-4 text-sm dark:text-gray-300 text-gray-700">
                    {concept.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ))}
  </div>
);

export default SkillsSection;
