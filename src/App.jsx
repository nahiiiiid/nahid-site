import React, { useState, useEffect, useMemo } from 'react';
import {
  Home, Briefcase, Code, GraduationCap, Mail, Github, Linkedin, MessageCircle, Sun, Moon,
  Layers, BookOpen, Star
} from 'lucide-react';

import { personalData } from './data/portfolioData';

import HomeSection from './components/sections/HomeSection';
import InsightsSection from './components/sections/InsightsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import EducationSection from './components/sections/EducationSection';
import ContactSection from './components/sections/ContactSection';

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [currentPage, setCurrentPage] = useState('Nahiiiiid');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#030712';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f9fafb';
    }
  }, [darkMode]);

  const navItems = useMemo(() => [
    { name: 'Nahiiiiid', icon: Home, component: HomeSection },
    { name: 'Insights', icon: BookOpen, component: InsightsSection },
    { name: 'Experience', icon: Briefcase, component: ExperienceSection },
    { name: 'Skills', icon: Code, component: SkillsSection },
    { name: 'Projects', icon: Layers, component: ProjectsSection },
    { name: 'Education', icon: GraduationCap, component: EducationSection },
    { name: 'Contact', icon: Mail, component: ContactSection },
  ], []);

  const socialLinks = [
    { icon: Github, href: `https://${personalData.github}`, title: "GitHub" },
    { icon: Mail, href: `mailto:${personalData.email}`, title: "Email" },
    { icon: MessageCircle, href: `https://wa.me/${personalData.whatsapp.replace('+', '')}`, title: "WhatsApp" },
    { icon: Linkedin, href: personalData.linkedin, title: "LinkedIn" },
  ];

  const CurrentComponent = navItems.find(item => item.name === currentPage)?.component || HomeSection;

  return (
    <div className={`min-h-screen font-inter ${darkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-stone-50 text-gray-900'} transition-colors duration-500`}>
      <nav className="sticky top-0 z-50 w-full dark:bg-gray-950 bg-white dark:border-b-gray-800 border-b border-gray-200 shadow-xl dark:shadow-gray-900">
        <div className="flex justify-between items-center py-4 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <h1
              className="text-2xl font-extrabold dark:text-blue-400 text-blue-600 cursor-pointer transition duration-200 hover:scale-105 hover:opacity-90"
              onClick={() => setCurrentPage('Nahiiiiid')}
            >
              nahiiiiid
            </h1>

            <div className="hidden lg:flex items-center space-x-4">
              {navItems.map((item, index) => (
                <React.Fragment key={item.name}>
                  <button
                    className={`p-2 rounded-lg transition duration-300 text-sm font-medium flex items-center space-x-2 ${currentPage === item.name
                        ? 'dark:bg-blue-800 bg-blue-100 dark:text-white text-blue-600'
                        : 'dark:text-gray-400 text-gray-600 hover:dark:bg-gray-800 hover:bg-gray-100'
                      }`}
                    onClick={() => setCurrentPage(item.name)}
                    title={item.name}
                  >
                    <item.icon size={18} />
                    <span className="hidden xl:inline">{item.name}</span>
                  </button>
                  {index < navItems.length - 1 && (
                    <div className="h-6 w-px dark:bg-gray-700 bg-gray-300"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {socialLinks.map((link, index) => (
              <React.Fragment key={link.title}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 dark:text-gray-400 text-gray-600 hover:dark:text-white hover:text-gray-900 transition duration-200"
                  title={link.title}
                >
                  <link.icon size={20} />
                </a>
                {index < socialLinks.length - 1 && (
                  <div className="h-6 w-px dark:bg-gray-700 bg-gray-300"></div>
                )}
              </React.Fragment>
            ))}

            <div className="h-6 w-px dark:bg-gray-700 bg-gray-300 hidden md:block"></div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full dark:bg-gray-800 bg-gray-100 dark:text-yellow-300 text-orange-500 hover:scale-110 transition duration-300"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="py-12 md:py-20 px-4 md:px-8 mx-auto w-full max-w-5xl">
        <CurrentComponent />
      </main>

      <footer className="py-6 border-t dark:border-gray-800 border-gray-200 mt-12">
        <div className="max-w-5xl mx-auto text-center text-sm dark:text-gray-500 text-gray-500">
          &copy; {new Date().getFullYear()} Nahid Hasan Saikot. Coded with <Code size={12} className="inline-block mx-1" /> and <Star size={12} className="inline-block mx-1 text-yellow-500" />.
        </div>
      </footer>
    </div>
  );
};

export default App;
