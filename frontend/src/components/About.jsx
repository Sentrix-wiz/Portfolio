import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { aboutData } from '../data/mock';
import { Check } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900">About Me</h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl">
            {aboutData.bio}
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold mb-10 text-gray-900">Technical Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.journey.map((phase, index) => (
              <Card key={index} className="bg-white border-gray-200 p-8 hover:shadow-xl transition-all duration-300 group">
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                
                <div className="mb-4">
                  <Badge className="bg-gray-100 text-gray-900 border-gray-200">
                    {phase.phase}
                  </Badge>
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-gray-700 transition-colors">
                  {phase.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {phase.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Strengths */}
        <div>
          <h3 className="text-3xl font-bold mb-10 text-gray-900">Core Strengths</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aboutData.strengths.map((strength, index) => (
              <div key={index} className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Check className="h-4 w-4 text-white" />
                </div>
                <span className="text-base text-gray-700 group-hover:text-gray-900 transition-colors flex-1">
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