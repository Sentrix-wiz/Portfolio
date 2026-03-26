import React from 'react';
import { Card } from './ui/card';
import { researchInterests } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const Research = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName] || LucideIcons.Circle;
    return <Icon className="h-6 w-6" />;
  };

  return (
    <section id="research" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Research Interests</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Areas of focus for PhD research in Robotics, Autonomous Systems, and Cyber-Physical Systems.
          </p>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchInterests.map((interest, index) => (
            <Card key={index} className="bg-[#12121a] border-[#1a1a2e] p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
              <div className="mb-4 text-cyan-500 group-hover:text-cyan-400 transition-colors">
                {getIcon(interest.icon)}
              </div>
              <h3 className="text-lg font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                {interest.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {interest.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;