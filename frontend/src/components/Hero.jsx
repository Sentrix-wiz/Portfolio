import React from 'react';
import { Button } from './ui/button';
import { Github, Mail, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-white">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          {/* Large Hello Text */}
          <h1 className="text-8xl md:text-9xl font-black mb-4 tracking-tight text-gray-900">
            Hello
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light">
            I'm {personalInfo.name.split(' ')[0]} • {personalInfo.title}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-16">
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-gray-900 mb-2">+200</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Projects Completed</div>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-gray-900 mb-2">+50</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Collaborations</div>
          </div>
          <div className="text-center p-6">
            <div className="text-5xl font-bold text-gray-900 mb-2">+2</div>
            <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Years Experience</div>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-lg text-gray-600 leading-relaxed">
            {personalInfo.description}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg"
            className="bg-gray-900 hover:bg-gray-800 text-white font-medium transition-all duration-200 px-8 py-6 text-base rounded-xl shadow-lg hover:shadow-xl"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200 px-8 py-6 text-base rounded-xl"
            onClick={() => window.open(personalInfo.github, '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            GitHub
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200 px-8 py-6 text-base rounded-xl"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;