import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { projects } from '../data/mock';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#222222]">Featured Projects</h2>
          <p className="text-xl text-[#7B7B7B] max-w-3xl">
            Selected research and development projects demonstrating autonomous systems, embedded experimentation, and technical prototyping capabilities.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project) => (
            <Card 
              key={project.id} 
              className="bg-white border-[#F8F8F8] overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden bg-[#F8F8F8]">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 right-4 bg-[#222222] text-white border-none font-medium">
                  {project.category}
                </Badge>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#222222] mb-2 group-hover:text-[#7B7B7B] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#222222] font-medium mb-3">
                  {project.subtitle}
                </p>
                <p className="text-[#7B7B7B] text-sm mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 4).map((tech, index) => (
                    <Badge key={index} variant="outline" className="text-xs border-[#F8F8F8] text-[#7B7B7B] bg-[#F8F8F8]">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge variant="outline" className="text-xs border-[#F8F8F8] text-[#7B7B7B]">
                      +{project.technologies.length - 4}
                    </Badge>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.github && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white flex-1 transition-all"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button 
                      size="sm" 
                      className="bg-[#222222] hover:bg-[#7B7B7B] text-white flex-1"
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View More */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            className="border-2 border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-white transition-all px-8 py-6"
            onClick={() => window.open('https://github.com/Sentrix-wiz', '_blank')}
          >
            View All Projects on GitHub
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;