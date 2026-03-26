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
    <section id="research" className="py-32 px-6 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">Research Interests</h2>
          <div className="w-16 h-1 bg-[#222222] mb-8" />
          <p className="text-xl text-[#7B7B7B] max-w-3xl leading-relaxed">
            Areas of focus for doctoral research in robotics, autonomous systems, and cyber-physical intelligence.
          </p>
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchInterests.map((interest, index) => (
            <Card 
              key={index} 
              className="bg-white border-none p-8 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#222222] flex items-center justify-center mb-6 group-hover:bg-[#7B7B7B] transition-colors">
                <div className="text-white">
                  {getIcon(interest.icon)}
                </div>
              </div>
              
              <h3 className="text-lg font-bold mb-3 text-[#222222] leading-tight">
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