import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { personalInfo } from '../data/mock';
import { Mail, Github, Linkedin, Download, Send, ArrowRight } from 'lucide-react';

const Contact = () => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  return (
    <section id="contact" className="py-32 px-6 bg-gradient-to-b from-[#0a0a0f] to-[#0f0f15] relative">
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="inline-block mb-4">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 px-4 py-2 text-sm font-medium">
              Let's Connect
            </Badge>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Interested in discussing robotics research, collaboration opportunities, or PhD programs? Let's connect.
          </p>
        </div>

        {/* Contact Card */}
        <Card className="bg-gradient-to-br from-[#12121a] to-[#0a0a0f] border-[#1a1a2e] p-12 md:p-16 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
          
          <div className="relative z-10">
            {/* Email Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 mb-6 animate-pulse">
                <Mail className="h-10 w-10 text-cyan-400" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-white">Email Me</h3>
              <p className="text-gray-400 mb-8 text-lg">
                Send a message directly to my inbox
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/50 px-10 py-7 text-lg rounded-xl group"
                onClick={handleEmailClick}
              >
                <Mail className="mr-3 h-6 w-6" />
                {personalInfo.email}
                <Send className="ml-3 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </div>

            {/* Divider */}
            <div className="relative my-12">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#1a1a2e]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-6 bg-gradient-to-r from-[#12121a] via-[#12121a] to-[#12121a] text-gray-400 text-lg">Or connect via</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              <Button 
                variant="outline"
                className="border-2 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 justify-start h-auto py-6 px-6 transition-all duration-300 hover:scale-105 rounded-xl group"
                onClick={() => window.open(personalInfo.github, '_blank')}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Github className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">GitHub</div>
                  <div className="text-sm text-gray-400">View repositories</div>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline"
                className="border-2 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 justify-start h-auto py-6 px-6 transition-all duration-300 hover:scale-105 rounded-xl group"
                onClick={() => window.open(personalInfo.linkedin, '_blank')}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg">LinkedIn</div>
                  <div className="text-sm text-gray-400">Professional profile</div>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Resume Download */}
            <div className="text-center pt-8 border-t-2 border-[#1a1a2e]">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 hover:scale-105 px-10 py-7 text-lg rounded-xl group"
                onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
              >
                <Download className="mr-3 h-6 w-6 group-hover:animate-bounce" />
                Download Resume / CV
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;