import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { aboutData } from '../data/mock';
import { ChevronRight, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="inline-block mb-4">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-4 py-2 text-sm font-medium">
              About Me
            </Badge>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Technical Journey
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-8" />
        </div>

        {/* Bio */}
        <div className="mb-20">
          <Card className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-[#1a1a2e] p-8 md:p-12">
            <p className="text-xl text-gray-300 leading-relaxed">
              {aboutData.bio}
            </p>
          </Card>
        </div>

        {/* Journey Timeline */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <Zap className="w-6 h-6 text-cyan-400" />
            <h3 className="text-3xl font-bold text-white">Evolution Path</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.journey.map((phase, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-[#1a1a2e] p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2 group relative overflow-hidden"
              >
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  {index + 1}
                </div>
                
                <div className="mb-4">
                  <Badge className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/40">
                    {phase.phase}
                  </Badge>
                </div>
                <h4 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {phase.title}
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {phase.description}
                </p>
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-500" />
              </Card>
            ))}
          </div>
        </div>

        {/* Key Strengths */}
        <div>
          <div className="flex items-center gap-3 mb-12">
            <Zap className="w-6 h-6 text-cyan-400" />
            <h3 className="text-3xl font-bold text-white">Core Strengths</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aboutData.strengths.map((strength, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-[#1a1a2e] p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ChevronRight className="h-5 w-5 text-cyan-400" />
                  </div>
                  <span className="text-lg text-gray-300 group-hover:text-white transition-colors flex-1">
                    {strength}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;