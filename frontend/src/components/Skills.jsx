import React from 'react';
import { Card } from './ui/card';
import { skills } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const Skills = () => {
  const skillCategories = Object.values(skills);

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName] || LucideIcons.Circle;
    return <Icon className="h-5 w-5" />;
  };

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Technical Capabilities</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Organized skill clusters spanning robotics, embedded systems, security awareness, software development, and AI-assisted workflows.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card key={catIndex} className="bg-[#12121a] border-[#1a1a2e] p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
              <h3 className="text-xl font-bold mb-6 text-cyan-400">
                {category.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-3 group">
                    <div className="flex-shrink-0 text-cyan-500 group-hover:text-cyan-400 transition-colors">
                      {getIcon(skill.icon)}
                    </div>
                    <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;