import React from 'react';
import { Button } from './ui/button';
import { Github, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 pointer-events-none" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white tracking-tight">
          {personalInfo.name}
        </h1>

        {/* Title with cyan accent */}
        <p className="text-2xl md:text-3xl font-semibold mb-6 text-cyan-400">
          {personalInfo.title}
        </p>

        {/* Tagline */}
        <p className="text-xl md:text-2xl mb-8 text-gray-300 font-light">
          {personalInfo.tagline}
        </p>

        {/* Description */}
        <p className="text-base md:text-lg mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed">
          {personalInfo.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <Button 
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all duration-200 hover:scale-105"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 hover:scale-105"
            onClick={() => window.open(personalInfo.github, '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            GitHub
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 hover:scale-105"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-cyan-500 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;