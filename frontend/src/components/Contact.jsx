import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { personalInfo } from '../data/mock';
import { Mail, Github, Linkedin, Download, ExternalLink } from 'lucide-react';

const Contact = () => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0f]">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Get In Touch</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interested in discussing robotics research, collaboration opportunities, or PhD programs? Let's connect.
          </p>
        </div>

        {/* Contact Card */}
        <Card className="bg-[#12121a] border-[#1a1a2e] p-8 md:p-12">
          {/* Email Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-500/20 mb-4">
              <Mail className="h-8 w-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Email Me</h3>
            <p className="text-gray-400 mb-6">
              Send a message directly to my inbox
            </p>
            <Button 
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all duration-200 hover:scale-105"
              onClick={handleEmailClick}
            >
              <Mail className="mr-2 h-5 w-5" />
              {personalInfo.email}
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#1a1a2e]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#12121a] text-gray-400">Or connect via</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <Button 
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 justify-start h-auto py-4"
              onClick={() => window.open(personalInfo.github, '_blank')}
            >
              <Github className="mr-3 h-5 w-5" />
              <div className="text-left">
                <div className="font-semibold">GitHub</div>
                <div className="text-xs text-gray-400">View repositories</div>
              </div>
            </Button>
            
            <Button 
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 justify-start h-auto py-4"
              onClick={() => window.open(personalInfo.linkedin, '_blank')}
            >
              <Linkedin className="mr-3 h-5 w-5" />
              <div className="text-left">
                <div className="font-semibold">LinkedIn</div>
                <div className="text-xs text-gray-400">Professional profile</div>
              </div>
            </Button>
          </div>

          {/* Resume Download */}
          <div className="text-center pt-6 border-t border-[#1a1a2e]">
            <Button 
              variant="outline"
              size="lg"
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10"
              onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume / CV
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;