import React from 'react';
import { Card } from './ui/card';
import { aboutData } from '../data/mock';
import { Zap, Target, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">About</h2>
          <div className="w-16 h-1 bg-[#222222] mb-12" />
        </div>

        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          {/* Left Column: Journey Story */}
          <div className="lg:col-span-7">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-[#222222] mb-6">
                {aboutData.story.split('\n\n')[0]}
              </p>
              <p className="text-lg leading-relaxed text-[#7B7B7B] mb-6">
                {aboutData.story.split('\n\n')[1]}
              </p>
              <p className="text-lg leading-relaxed text-[#7B7B7B]">
                {aboutData.story.split('\n\n')[2]}
              </p>
            </div>
          </div>

          {/* Right Column: Journey Timeline */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {aboutData.journey.map((phase, index) => (
                <div key={index} className="border-l-2 border-[#F8F8F8] pl-6 py-2">
                  <div className="text-xs uppercase tracking-widest text-[#7B7B7B] mb-1">
                    {phase.period}
                  </div>
                  <h4 className="text-base font-bold text-[#222222] mb-2">
                    {phase.title}
                  </h4>
                  <p className="text-sm text-[#7B7B7B] leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutData.highlights.map((highlight, index) => {
            const icons = [Zap, Target, Lightbulb];
            const Icon = icons[index];
            return (
              <Card key={index} className="bg-[#F8F8F8] border-none p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-[#222222] flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-[#222222] mb-3">
                  {highlight.title}
                </h4>
                <p className="text-sm text-[#7B7B7B] leading-relaxed">
                  {highlight.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;