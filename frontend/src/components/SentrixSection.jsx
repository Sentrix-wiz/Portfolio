import React from 'react';
import { Card } from './ui/card';
import { sentrixInitiative } from '../data/mock';
import { Rocket, Target, Users, TrendingUp } from 'lucide-react';

const SentrixSection = () => {
  return (
    <section id="sentrix" className="py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <div className="text-sm uppercase tracking-widest text-[#7B7B7B] mb-4">Deep-Tech Initiative</div>
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">
            {sentrixInitiative.name}
          </h2>
          <div className="w-16 h-1 bg-[#222222] mb-8" />
          <p className="text-2xl text-[#222222] font-light leading-relaxed max-w-4xl">
            {sentrixInitiative.tagline}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-4">Mission</h3>
            <p className="text-lg text-[#222222] leading-relaxed">
              {sentrixInitiative.mission}
            </p>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-4">Vision</h3>
            <p className="text-lg text-[#7B7B7B] leading-relaxed">
              {sentrixInitiative.vision}
            </p>
          </div>
        </div>

        {/* Focus Areas */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-8">Focus Areas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sentrixInitiative.focus.map((item, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border border-[#F8F8F8] hover:border-[#222222] transition-colors">
                <div className="w-2 h-2 rounded-full bg-[#222222]" />
                <span className="text-[#222222]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <h3 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-8">Development Roadmap</h3>
          <div className="space-y-6">
            {sentrixInitiative.futureRoadmap.map((phase, index) => (
              <div key={index} className="border-l-2 border-[#F8F8F8] pl-8 py-2 relative">
                <div className="absolute left-0 top-4 w-2 h-2 rounded-full bg-[#222222] -translate-x-[5px]" />
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg font-bold text-[#222222]">{phase.phase}</h4>
                  <span className="text-sm text-[#7B7B7B]">{phase.timeline}</span>
                </div>
                <p className="text-[#7B7B7B]">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Status Note */}
        <div className="mt-16 p-8 bg-[#F8F8F8] border-l-4 border-[#222222]">
          <p className="text-sm text-[#7B7B7B] leading-relaxed">
            <span className="font-bold text-[#222222]">Platform Status:</span> {sentrixInitiative.status} — Currently developing online platform and initial product line. Focused on research-aligned tool development and community building.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SentrixSection;