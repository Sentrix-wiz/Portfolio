import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0f] border-t border-[#1a1a2e] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Name & Title */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-1">{personalInfo.name}</h3>
            <p className="text-sm text-gray-400">{personalInfo.title}</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <a 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#12121a] border border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 transition-all duration-200 hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#12121a] border border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 transition-all duration-200 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`}
              className="w-10 h-10 rounded-full bg-[#12121a] border border-[#1a1a2e] flex items-center justify-center text-cyan-400 hover:border-cyan-500 hover:text-cyan-300 transition-all duration-200 hover:scale-110"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} {personalInfo.name}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Built for PhD Applications
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;