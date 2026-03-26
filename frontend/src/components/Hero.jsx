import React from 'react';
import { Button } from './ui/button';
import { Github, Download, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Vertical Micro Text */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="flex flex-col gap-8 text-xs uppercase tracking-widest text-[#7B7B7B] transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>
              <span>{personalInfo.heroMicroText.year}</span>
              <span className="text-[#222222] font-semibold">{personalInfo.heroMicroText.role}</span>
              <span>{personalInfo.heroMicroText.discipline}</span>
            </div>
          </div>

          {/* Center: Main Content */}
          <div className=\"lg:col-span-7\">
            {/* Large Typography Hero */}
            <h1 className=\"text-7xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tight text-[#222222] leading-none\">
              Hello
            </h1>

            {/* Research Tagline */}
            <h2 className=\"text-3xl md:text-4xl font-bold mb-6 text-[#222222] leading-tight\">
              {personalInfo.tagline}
            </h2>

            {/* Subtitle */}
            <p className=\"text-lg md:text-xl text-[#7B7B7B] mb-12 leading-relaxed max-w-2xl\">
              {personalInfo.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className=\"flex flex-wrap gap-4 mb-16\">
              <Button 
                size=\"lg\"
                className=\"bg-[#222222] hover:bg-[#7B7B7B] text-white font-medium transition-all px-8 py-6 text-base\"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Research Projects
                <ArrowRight className=\"ml-2 h-5 w-5\" />
              </Button>
              
              <Button 
                size=\"lg\"
                variant=\"outline\"
                className=\"border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white transition-all px-8 py-6 text-base\"
                onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
              >
                <Download className=\"mr-2 h-5 w-5\" />
                Download Resume
              </Button>
              
              <Button 
                size=\"lg\"
                variant=\"outline\"
                className=\"border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white transition-all px-8 py-6 text-base\"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Mail className=\"mr-2 h-5 w-5\" />
                Contact
              </Button>
            </div>

            {/* Hero Metrics */}
            <div className=\"grid grid-cols-2 md:grid-cols-4 gap-8\">
              <div>
                <div className=\"text-4xl font-bold text-[#222222] mb-2\">{personalInfo.metrics.experiments}</div>
                <div className=\"text-sm text-[#7B7B7B] uppercase tracking-wide\">Autonomous Experiments</div>
              </div>
              <div>
                <div className=\"text-4xl font-bold text-[#222222] mb-2\">{personalInfo.metrics.prototypes}</div>
                <div className=\"text-sm text-[#7B7B7B] uppercase tracking-wide\">Embedded Prototypes</div>
              </div>
              <div>
                <div className=\"text-4xl font-bold text-[#222222] mb-2\">{personalInfo.metrics.systems}</div>
                <div className=\"text-sm text-[#7B7B7B] uppercase tracking-wide\">Systems Integrated</div>
              </div>
              <div>
                <div className=\"text-4xl font-bold text-[#222222] mb-2\">{personalInfo.metrics.domains}</div>
                <div className=\"text-sm text-[#7B7B7B] uppercase tracking-wide\">Research Domains</div>
              </div>
            </div>
          </div>

          {/* Right: Portrait */}
          <div className=\"lg:col-span-4\">
            <div className=\"aspect-[3/4] bg-[#F8F8F8] rounded-2xl overflow-hidden\">
              {/* Placeholder for portrait - replace with actual image */}
              <div className=\"w-full h-full flex items-center justify-center\">
                <div className=\"text-center p-8\">
                  <div className=\"w-32 h-32 rounded-full bg-[#222222] mx-auto mb-4 flex items-center justify-center\">
                    <span className=\"text-5xl font-bold text-white\">PM</span>
                  </div>
                  <p className=\"text-sm text-[#7B7B7B]\">Portrait Placeholder</p>
                  <p className=\"text-xs text-[#7B7B7B] mt-2\">Add your professional photo</p>
                </div>
              </div>
              {/* Uncomment when you have a portrait image:
              <img 
                src={personalInfo.profileImage} 
                alt={personalInfo.name}
                className=\"w-full h-full object-cover\"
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