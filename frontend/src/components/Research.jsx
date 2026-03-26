import React from 'react';
import { Card } from './ui/card';
import { researchInterests } from '../data/mock';
import * as LucideIcons from 'lucide-react';

const Research = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName] || LucideIcons.Circle;
    return <Icon className="h-7 w-7" />;
  };

  return (
    <section id="research" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#222222]">Research Interests</h2>
          <p className="text-xl text-[#7B7B7B] max-w-3xl">
            Areas of focus for PhD research in Robotics, Autonomous Systems, and Cyber-Physical Systems.
          </p>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchInterests.map((interest, index) => (
            <Card 
              key={index} 
              className="bg-white border-[#F8F8F8] p-8 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#222222] flex items-center justify-center mb-6 group-hover:bg-[#7B7B7B] transition-colors">
                <div className="text-white">
                  {getIcon(interest.icon)}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-[#222222] group-hover:text-[#7B7B7B] transition-colors">
                {interest.title}
              </h3>
              
              <p className="text-sm text-[#7B7B7B] leading-relaxed">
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