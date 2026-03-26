import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { aboutData } from '../data/mock';
import { ChevronRight } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">About Me</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto" />
        </div>

        {/* Bio */}
        <div className="mb-16">
          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto">
            {aboutData.bio}
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-cyan-400">Technical Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.journey.map((phase, index) => (
              <Card key={index} className="bg-[#12121a] border-[#1a1a2e] p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
                <div className="mb-3">
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    {phase.phase}
                  </Badge>
                </div>
                <h4 className="text-lg font-semibold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                  {phase.title}
                </h4>
                <p className="text-sm text-gray-400">
                  {phase.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Strengths */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-cyan-400">Core Strengths</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {aboutData.strengths.map((strength, index) => (
              <div key={index} className="flex items-start gap-3 group">
                <ChevronRight className="h-5 w-5 text-cyan-500 mt-0.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  {strength}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;