import React from 'react';
import { Card } from './ui/card';
import { skills } from '../data/mock';

const Skills = () => {
  const skillCategories = Object.values(skills);

  return (
    <section id="skills" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">Technical Capabilities</h2>
          <div className="w-16 h-1 bg-[#222222]" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card 
              key={catIndex} 
              className="bg-[#F8F8F8] border-none p-10 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-8 text-[#222222] leading-tight">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between pb-3 border-b border-[#222222]/10 last:border-0">
                    <span className="text-[#222222] font-medium">
                      {skill.name}
                    </span>
                    <span className="text-xs text-[#7B7B7B] uppercase tracking-wider">
                      {skill.level}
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