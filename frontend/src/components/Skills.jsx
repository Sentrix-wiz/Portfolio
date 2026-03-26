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
    <section id="skills" className="py-32 px-6 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#222222]">Technical Capabilities</h2>
          <p className="text-xl text-[#7B7B7B] max-w-3xl">
            Organized skill clusters spanning robotics, embedded systems, security awareness, software development, and AI-assisted workflows.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card 
              key={catIndex} 
              className="bg-white border-[#F8F8F8] p-8 hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-8 text-[#222222]">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F8F8] transition-all group">
                    <div className="flex-shrink-0 text-[#222222] group-hover:text-[#7B7B7B] transition-colors">
                      {getIcon(skill.icon)}
                    </div>
                    <span className="text-[#7B7B7B] text-sm group-hover:text-[#222222] transition-colors">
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