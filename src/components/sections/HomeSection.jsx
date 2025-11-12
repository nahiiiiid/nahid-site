import { Mail, Github, Hash, Code, Activity } from "lucide-react";
import { personalData } from "../../data/portfolioData";

const HomeSection = () => (
  <div className="space-y-8">
    <div
      className="w-full h-40 md:h-64 bg-cover bg-center rounded-lg shadow-xl"
      style={{ backgroundImage: `url(${personalData.coverPhotoUrl})` }}
    >
      <div className="flex items-center justify-center h-full bg-black bg-opacity-30 rounded-lg">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white text-shadow-lg">Nahid's Digital Forge</h1>
      </div>
    </div>

    <div className="flex flex-col md:flex-row gap-8 items-start p-4 md:p-6 dark:bg-gray-900 bg-white rounded-xl shadow-lg border dark:border-gray-800 border-gray-200">
      <div className="shrink-0">
        <img
          src={personalData.profilePhotoUrl}
          alt="Profile"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 dark:border-blue-400 border-blue-600 shadow-2xl transition duration-300 transform hover:scale-105"
        />
      </div>

      <div className="flex-grow space-y-3 pt-2">
        <h2 className="text-2xl md:text-4xl font-extrabold dark:text-white text-gray-900">
          Hey — I'm <span className="dark:text-blue-400 text-blue-600">Nahid Hasan Saikot</span>
        </h2>
        <p className="text-xl dark:text-gray-300 text-gray-600 font-mono italic">{personalData.title}</p>

        <div className="pt-4 space-y-2 dark:text-gray-400 text-gray-700">
          <div className="flex items-center space-x-2">
            <Mail size={18} className="dark:text-blue-400 text-blue-600" />
            <a href={`mailto:${personalData.email}`} className="hover:underline transition duration-200">{personalData.email}</a>
          </div>
          <div className="flex items-center space-x-2">
            <Github size={18} className="dark:text-blue-400 text-blue-600" />
            <a href={`https://${personalData.github}`} target="_blank" rel="noopener noreferrer" className="hover:underline transition duration-200">{personalData.github}</a>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-sm">
            {personalData.codingProfiles.map((profile, index) => (
              <a key={index} href={profile.url} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-blue-500 transition duration-200">
                <profile.icon size={16} className="dark:text-blue-400 text-blue-600" />
                <span>{profile.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HomeSection;
