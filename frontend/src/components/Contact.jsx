import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { personalInfo } from '../data/mock';
import { Mail, Github, Linkedin, Download, ArrowRight } from 'lucide-react';

const Contact = () => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  return (
    <section id="contact" className="py-32 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#222222]">Get In Touch</h2>
          <p className="text-xl text-[#7B7B7B] max-w-2xl mx-auto">
            Interested in discussing robotics research, collaboration opportunities, or PhD programs? Let's connect.
          </p>
        </div>

        {/* Contact Card */}
        <Card className="bg-[#F8F8F8] border-none p-12 md:p-16">
          {/* Email Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#222222] mb-6">
              <Mail className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold mb-3 text-[#222222]">Email Me</h3>
            <p className="text-[#7B7B7B] mb-8 text-lg">
              Send a message directly to my inbox
            </p>
            <Button 
              size="lg"
              className="bg-[#222222] hover:bg-[#7B7B7B] text-white font-medium transition-all px-10 py-7 text-lg rounded-xl shadow-lg"
              onClick={handleEmailClick}
            >
              <Mail className="mr-3 h-6 w-6" />
              {personalInfo.email}
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-12">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-6 bg-[#F8F8F8] text-[#7B7B7B] text-lg">Or connect via</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <Button 
              variant="outline"
              className="border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white justify-start h-auto py-6 px-6 transition-all rounded-xl"
              onClick={() => window.open(personalInfo.github, '_blank')}
            >
              <div className="w-12 h-12 rounded-lg bg-[#222222] flex items-center justify-center mr-4">
                <Github className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">GitHub</div>
                <div className="text-sm text-[#7B7B7B]">View repositories</div>
              </div>
              <ArrowRight className="ml-auto h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline"
              className="border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white justify-start h-auto py-6 px-6 transition-all rounded-xl"
              onClick={() => window.open(personalInfo.linkedin, '_blank')}
            >
              <div className="w-12 h-12 rounded-lg bg-[#222222] flex items-center justify-center mr-4">
                <Linkedin className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold text-lg">LinkedIn</div>
                <div className="text-sm text-[#7B7B7B]">Professional profile</div>
              </div>
              <ArrowRight className="ml-auto h-5 w-5" />
            </Button>
          </div>

          {/* Resume Download */}
          <div className="text-center pt-8 border-t-2 border-gray-300">
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white transition-all px-10 py-7 text-lg rounded-xl"
              onClick={() => window.open(personalInfo.resumeUrl, '_blank')}
            >
              <Download className="mr-3 h-6 w-6" />
              Download Resume / CV
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;