import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0f] border-t-2 border-[#1a1a2e] py-16 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Name & Title */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">
              {personalInfo.name}
            </h3>
            <p className="text-gray-400">{personalInfo.title}</p>
            <p className="text-sm text-cyan-400 mt-1">Building the future of autonomous systems</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-2 border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-2 border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-2 border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[#1a1a2e]">
          <p className="text-sm text-gray-400 text-center md:text-left">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-2">
            Built for PhD Applications with <Heart className="w-4 h-4 text-cyan-400 fill-cyan-400 animate-pulse" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;