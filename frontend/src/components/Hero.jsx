import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center px-8 lg:px-16 py-12 bg-white">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="relative">
            {/* Vertical Text on Far Left */}
            <div className="absolute left-[-60px] top-0 hidden xl:block">
              <div className="flex flex-col gap-8 text-[10px] uppercase tracking-[0.2em] text-[#7B7B7B]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                <span>Product designer</span>
                <span>2024</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-16 mb-16">
              <div>
                <div className="text-5xl font-light mb-2 text-[#222222]">+200</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-[#7B7B7B]">Project completed</div>
              </div>
              <div>
                <div className="text-5xl font-light mb-2 text-[#222222]">+50</div>
                <div className="text-[11px] uppercase tracking-[0.15em] text-[#7B7B7B]">Startup raised</div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-[140px] lg:text-[180px] font-light leading-[0.85] mb-8 text-[#222222] tracking-tight">
              Hello
            </h1>

            {/* Subtitle */}
            <p className="text-[13px] text-[#222222] mb-4" style={{ letterSpacing: '0.02em' }}>
              &mdash; It's {personalInfo.name.split(' ')[0]} a design wizard
            </p>

            {/* Scroll Down */}
            <button className="mt-16 text-[11px] uppercase tracking-[0.15em] text-[#7B7B7B] hover:text-[#222222] transition-colors flex items-center gap-2 group">
              Scroll down <ChevronDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>

          {/* Right: Portrait */}
          <div className="relative">
            <div className="aspect-[3/4] bg-[#F8F8F8] overflow-hidden">
              {/* Placeholder for portrait */}
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="text-center p-8">
                  <div className="w-40 h-40 rounded-full bg-[#222222] mx-auto mb-6 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white">PM</span>
                  </div>
                  <p className="text-sm text-[#7B7B7B] mb-2">Professional Portrait</p>
                  <p className="text-xs text-[#7B7B7B]">Add grayscale photo here</p>
                </div>
              </div>
              {/* Uncomment when you have portrait:
              <img 
                src={personalInfo.profileImage} 
                alt={personalInfo.name}
                className="w-full h-full object-cover grayscale"
              />
              */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;