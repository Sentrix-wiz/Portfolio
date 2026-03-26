import React from 'react';
import { Card } from './ui/card';
import { experience, education, certifications } from '../data/mock';
import { Briefcase, GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-[#F8F8F8]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">Experience</h2>
          <div className="w-16 h-1 bg-[#222222]" />
        </div>

        {/* Professional Experience */}
        <div className="space-y-16 mb-24">
          {experience.map((exp, index) => (
            <div key={exp.id} className="relative">
              {/* Timeline Connector */}
              {index < experience.length - 1 && (
                <div className="absolute left-6 top-24 bottom-0 w-px bg-[#222222]/20" />
              )}
              
              <Card className="bg-white border-none p-10 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-xl bg-[#222222] flex items-center justify-center flex-shrink-0">
                    <Briefcase className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#222222] mb-1">{exp.role}</h3>
                        <div className="text-base text-[#222222] font-medium mb-2">{exp.company}</div>
                        <div className="flex flex-wrap gap-4 text-sm text-[#7B7B7B]">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      {exp.current && (
                        <span className="px-3 py-1 bg-[#222222] text-white text-xs uppercase tracking-wider rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-[#7B7B7B] mb-6 leading-relaxed">{exp.description}</p>
                    
                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                          <span className="text-sm text-[#7B7B7B] leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mb-24">
          <h3 className="text-4xl font-bold mb-12 text-[#222222]">Education</h3>
          {education.map((edu, index) => (
            <Card key={index} className="bg-white border-none p-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-[#222222] flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-[#222222] mb-2">{edu.degree}</h4>
                  <div className="text-base text-[#222222] font-medium mb-1">{edu.institution}</div>
                  <div className="flex items-center gap-4 text-sm text-[#7B7B7B] mb-4">
                    <span>{edu.period}</span>
                    <span>•</span>
                    <span>CGPA: {edu.cgpa}</span>
                  </div>
                  <ul className="space-y-2">
                    {edu.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                        <span className="text-sm text-[#7B7B7B]">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-4xl font-bold mb-12 text-[#222222]">Certifications</h3>
          <div className="grid grid-cols-1 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="p-6 border-l-4 border-[#222222] bg-white">
                <div className="flex items-start gap-4">
                  <Award className="h-5 w-5 text-[#222222] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-bold text-[#222222] mb-1">{cert.name}</h4>
                    <div className="text-sm text-[#7B7B7B] mb-2">{cert.issuer} • {cert.year}</div>
                    <p className="text-sm text-[#7B7B7B]">{cert.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;