import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { experience } from '../data/mock';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-[#F8F8F8]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#222222]">Experience</h2>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experience.map((exp, index) => (
            <Card 
              key={index} 
              className="bg-white border-[#F8F8F8] p-10 hover:shadow-xl transition-all duration-300"
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="mb-6 lg:mb-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#222222] flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#222222]">{exp.role}</h3>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[#222222] font-semibold text-lg mb-4">
                    <span>{exp.company}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-6 text-sm text-[#7B7B7B]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[#7B7B7B] text-lg mb-6">{exp.description}</p>

              {/* Highlights */}
              <div className="space-y-3">
                {exp.highlights.map((highlight, hIndex) => (
                  <div key={hIndex} className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#F8F8F8] transition-all">
                    <div className="w-2 h-2 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                    <span className="text-[#7B7B7B] text-sm">{highlight}</span>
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

export default Experience;