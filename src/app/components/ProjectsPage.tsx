import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, Filter, Calendar, MapPin, Eye, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectsPageProps {
  onProjectSelect: (projectId: string) => void;
}

export function ProjectsPage({ onProjectSelect }: ProjectsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const projects = [
    {
      id: '1',
      title: 'Modern Office Complex',
      category: 'Commercial',
      description: 'A sustainable 15-story office building with innovative energy systems and smart building technology.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      year: '2024',
      location: 'Downtown District',
      client: 'Metropolitan Business Group',
      area: '450,000 sq ft',
      tags: ['Sustainable Design', 'LEED Certified', 'Steel Frame', 'Smart Systems']
    },
    {
      id: '2',
      title: 'Residential Tower Design',
      category: 'Residential',
      description: 'Luxury residential tower with smart home integration, green spaces, and panoramic city views.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      year: '2023',
      location: 'Metropolitan Area',
      client: 'Urban Living Solutions',
      area: '850,000 sq ft',
      tags: ['Smart Home', 'Green Design', 'Urban Living', 'Luxury']
    },
    {
      id: '3',
      title: 'Industrial Facility',
      category: 'Industrial',
      description: 'State-of-the-art manufacturing facility with automated systems and optimized workflow design.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&h=600&fit=crop',
      year: '2024',
      location: 'Industrial Zone',
      client: 'Advanced Manufacturing Corp',
      area: '320,000 sq ft',
      tags: ['Automation', 'Manufacturing', 'Industrial Design', 'Efficiency']
    },
    {
      id: '4',
      title: 'Educational Campus',
      category: 'Educational',
      description: 'Modern university campus with flexible learning spaces and sustainable infrastructure.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      year: '2023',
      location: 'University District',
      client: 'State University',
      area: '1,200,000 sq ft',
      tags: ['Educational', 'Flexible Spaces', 'Campus Design', 'Sustainable']
    },
    {
      id: '5',
      title: 'Healthcare Center',
      category: 'Healthcare',
      description: 'Comprehensive healthcare facility designed for patient comfort and operational efficiency.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
      year: '2022',
      location: 'Medical District',
      client: 'Regional Health System',
      area: '280,000 sq ft',
      tags: ['Healthcare', 'Patient-Centered', 'Medical Equipment', 'Healing Environment']
    },
    {
      id: '6',
      title: 'Mixed-Use Development',
      category: 'Mixed-Use',
      description: 'Integrated development combining retail, office, and residential spaces in a walkable community.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
      year: '2024',
      location: 'City Center',
      client: 'Urban Development Partners',
      area: '2,100,000 sq ft',
      tags: ['Mixed-Use', 'Community Design', 'Walkable', 'Urban Planning']
    }
  ];

  const categories = ['All', 'Commercial', 'Residential', 'Industrial', 'Educational', 'Healthcare', 'Mixed-Use'];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12"
        >
          <h1 className="text-4xl lg:text-5xl">Our Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our comprehensive portfolio of engineering and architectural projects across various sectors.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6 mb-12"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 transition-all duration-200 focus:scale-105"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="transition-all duration-200 hover:scale-105"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => onProjectSelect(project.id)}
            >
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-b from-background to-accent/10">
                <div className="relative overflow-hidden h-64">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <Badge variant="secondary" className="backdrop-blur-sm bg-background/80 border-0">
                      {project.category}
                    </Badge>
                    <Badge variant="outline" className="backdrop-blur-sm bg-background/80 border-0">
                      {project.year}
                    </Badge>
                  </div>

                  {/* Hover Information Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: hoveredProject === project.id ? 1 : 0,
                      y: hoveredProject === project.id ? 0 : 20
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-x-4 bottom-4 space-y-3"
                  >
                    <div className="space-y-2">
                      <h3 className="text-white font-medium text-lg leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-white/90 text-sm line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-white/80 text-xs">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{project.year}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 2).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs bg-white/10 text-white border-white/20">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs bg-white/10 text-white border-white/20">
                            +{project.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                      
                      <Button size="sm" variant="secondary" className="gap-1 text-xs">
                        <Eye className="h-3 w-3" />
                        View
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </motion.div>

                  {/* Default Bottom Info (when not hovered) */}
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ 
                      opacity: hoveredProject === project.id ? 0 : 1
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4"
                  >
                    <h3 className="text-white font-medium text-lg">
                      {project.title}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {project.location}
                    </p>
                  </motion.div>
                </div>

                {/* Card Footer */}
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Client</span>
                      <span className="text-sm">{project.client}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Area</span>
                      <span className="text-sm">{project.area}</span>
                    </div>
                  </div>
                  
                  <div className="pt-2 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge variant="default" className="text-xs">
                        Completed
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">No projects found matching your criteria.</p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              variant="outline"
              className="mt-4 transition-all duration-200 hover:scale-105"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}