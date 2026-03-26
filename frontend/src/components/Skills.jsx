import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { skills } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const Skills = () => {
  const skillCategories = Object.values(skills);

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName] || LucideIcons.Circle;
    return <Icon className="h-5 w-5" />;
  };

  return (
    <section id="skills" className="py-32 px-6 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="inline-block mb-4">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-4 py-2 text-sm font-medium">
              Expertise
            </Badge>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Technical Capabilities
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Organized skill clusters spanning robotics, embedded systems, security awareness, software development, and AI-assisted workflows.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card 
              key={catIndex} 
              className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-[#1a1a2e] p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 group"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LucideIcons.Zap className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {category.title}
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-3 p-3 rounded-lg bg-[#0a0a0f]/50 border border-[#1a1a2e] hover:border-cyan-500/30 transition-all duration-300 group/item">
                    <div className="flex-shrink-0 text-cyan-500 group-hover/item:text-cyan-400 group-hover/item:scale-110 transition-all">
                      {getIcon(skill.icon)}
                    </div>
                    <span className="text-gray-300 text-sm group-hover/item:text-white transition-colors">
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