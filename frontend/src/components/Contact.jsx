import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { contact } from '../data/mock';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const handleEmailClick = () => {
    window.location.href = `mailto:${contact.email}`;
  };

  return (
    <section id="contact" className="py-32 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">Get In Touch</h2>
          <div className="w-16 h-1 bg-[#222222] mx-auto mb-8" />
          <p className="text-xl text-[#7B7B7B] leading-relaxed">
            {contact.closingLine}
          </p>
        </div>

        {/* Contact Card */}
        <Card className="bg-[#F8F8F8] border-none p-12 md:p-16">
          {/* Email Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#222222] mb-6">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-[#222222]">Email</h3>
            <p className="text-[#7B7B7B] mb-8">
              Preferred method for research collaboration inquiries
            </p>
            <Button 
              size="lg"
              className="bg-[#222222] hover:bg-[#7B7B7B] text-white font-medium transition-all px-10 py-6 group"
              onClick={handleEmailClick}
            >
              <Mail className="mr-3 h-5 w-5" />
              {contact.email}
              <Send className="ml-3 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-12">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#222222]/20"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-6 bg-[#F8F8F8] text-[#7B7B7B] text-sm">Or connect via</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button 
              variant="outline"
              className="border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white justify-start h-auto py-6 px-6 transition-all"
              onClick={() => window.open(contact.github, '_blank')}
            >
              <div className="w-10 h-10 rounded-lg bg-[#222222] flex items-center justify-center mr-4">
                <Github className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold">GitHub</div>
                <div className="text-xs text-[#7B7B7B]">Code repositories</div>
              </div>
            </Button>
            
            <Button 
              variant="outline"
              className="border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white justify-start h-auto py-6 px-6 transition-all"
              onClick={() => window.open(contact.linkedin, '_blank')}
            >
              <div className="w-10 h-10 rounded-lg bg-[#222222] flex items-center justify-center mr-4">
                <Linkedin className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold">LinkedIn</div>
                <div className="text-xs text-[#7B7B7B]">Professional profile</div>
              </div>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;