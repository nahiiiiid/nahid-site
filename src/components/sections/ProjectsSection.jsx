import { Layers } from "lucide-react";
import ProjectCard from "../ui/ProjectCard";
import { projectsData } from "../../data/portfolioData";

const ProjectsSection = () => {
  const machineLearningProjects = projectsData.filter(p => p.type === "Machine Learning Project");
  const fullStackProjects = projectsData.filter(p => p.type === "Full Stack Project");
  const complexEngineeringProjects = projectsData.filter(p => p.type === "Complex Engineering Project");

  const projectSubsections = [
    { title: "Machine Learning Projects", data: machineLearningProjects },
    { title: "Full Stack Projects", data: fullStackProjects },
    { title: "Complex Engineering Projects", data: complexEngineeringProjects },
  ];

  return (
    <div className="space-y-12">
      <h2 className="text-3xl font-bold dark:text-blue-400 text-blue-600 border-b pb-2 dark:border-gray-700 border-gray-200">
        <Layers className="inline-block mr-2" size={24} />
        Key Projects & Artifacts
      </h2>

      {projectSubsections.map((section, index) => (
        <div key={index} className="space-y-6">
          <h3 className="text-2xl font-bold dark:text-white text-gray-900 border-l-4 dark:border-teal-400 border-teal-600 pl-3">{section.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.data.map((project, i) => (
              <ProjectCard key={i} project={project} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectsSection;
