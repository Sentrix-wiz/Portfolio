import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { projects } from '../data/mock';
import { ExternalLink, Github, X, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-32 px-6 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-6xl font-bold mb-6 text-[#222222] tracking-tight">Research Projects</h2>
          <div className="w-16 h-1 bg-[#222222] mb-8" />
          <p className="text-xl text-[#7B7B7B] max-w-3xl leading-relaxed">
            Experimental systems demonstrating autonomous navigation, embedded prototyping, and developer tool engineering.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="bg-white border-none overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Project Image */}
                <div className="lg:col-span-5 h-80 lg:h-auto relative overflow-hidden bg-[#F8F8F8]">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-white text-[#222222] border-none font-medium px-4 py-1.5">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                {/* Project Content */}
                <div className="lg:col-span-7 p-10 lg:p-12">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="text-sm text-[#7B7B7B] uppercase tracking-wider mb-2">
                        Project {String(index + 1).padStart(2, '0')}
                      </div>
                      <h3 className="text-3xl font-bold text-[#222222] mb-2 group-hover:text-[#7B7B7B] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-base text-[#7B7B7B] font-medium mb-6">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="text-sm text-[#7B7B7B]">{project.year}</div>
                  </div>
                  
                  <p className="text-[#7B7B7B] leading-relaxed mb-8">
                    {project.overview}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.slice(0, 6).map((tech, i) => (
                      <span key={i} className="text-xs px-3 py-1.5 bg-[#F8F8F8] text-[#7B7B7B] rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <Button 
                      size="sm" 
                      className="bg-[#222222] hover:bg-[#7B7B7B] text-white text-sm group/btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      View Case Study
                      <ChevronRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                    
                    {project.github && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.github, '_blank');
                        }}
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                    )}
                    
                    {project.liveUrl && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.liveUrl, '_blank');
                        }}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold text-[#222222] mb-2">
                {selectedProject.title}
              </DialogTitle>
              <p className="text-[#7B7B7B]">{selectedProject.subtitle}</p>
            </DialogHeader>
            
            <div className="space-y-8 pt-6">
              {/* Challenge */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-3">Challenge</h4>
                <p className="text-[#222222] leading-relaxed">{selectedProject.challenge}</p>
              </div>

              {/* Approach */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-3">Approach</h4>
                <ul className="space-y-2">
                  {selectedProject.approach.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                      <span className="text-[#7B7B7B]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Highlights */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-3">Technical Highlights</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedProject.technicalHighlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="w-4 h-4 text-[#222222] mt-0.5 flex-shrink-0" />
                      <span className="text-[#7B7B7B]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-3">Results</h4>
                <ul className="space-y-2">
                  {selectedProject.results.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                      <span className="text-[#7B7B7B]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Learnings */}
              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#7B7B7B] mb-3">Key Learnings</h4>
                <ul className="space-y-2">
                  {selectedProject.learnings.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#222222] mt-2 flex-shrink-0" />
                      <span className="text-[#7B7B7B]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};

export default Projects;