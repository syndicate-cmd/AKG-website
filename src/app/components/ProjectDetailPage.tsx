import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Calendar, MapPin, Users, Award } from 'lucide-react';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
}

export function ProjectDetailPage({ projectId, onBack }: ProjectDetailPageProps) {
  // Mock project data - in a real app, this would come from an API or database
  const projectData: Record<string, any> = {
    '1': {
      title: 'Modern Office Complex',
      category: 'Commercial Architecture',
      description: 'A revolutionary 15-story office building that combines sustainable design with cutting-edge technology. This project showcases our commitment to environmental responsibility while creating inspiring workspaces for modern businesses.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop',
      year: '2024',
      location: 'Downtown District',
      client: 'Metropolitan Business Group',
      area: '450,000 sq ft',
      status: 'Completed',
      tags: ['Sustainable Design', 'LEED Certified', 'Steel Frame', 'Smart Systems'],
      features: [
        'LEED Platinum Certification',
        'Smart Building Management System',
        'Green Roof and Living Walls',
        'Energy-Efficient HVAC Systems',
        'Natural Lighting Optimization',
        'Electric Vehicle Charging Stations'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop'
      ]
    },
    '2': {
      title: 'Residential Tower Design',
      category: 'Residential',
      description: 'A luxury residential tower that redefines urban living with smart home integration, panoramic views, and community-focused amenities. This 30-story tower represents the future of sustainable residential design.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop',
      year: '2023',
      location: 'Metropolitan Area',
      client: 'Urban Living Solutions',
      area: '850,000 sq ft',
      status: 'Completed',
      tags: ['Smart Home', 'Green Design', 'Urban Living', 'Luxury'],
      features: [
        'Smart Home Automation',
        'Rooftop Garden and Recreation',
        'Energy-Efficient Design',
        'Premium Amenities',
        'Panoramic City Views',
        'Integrated Transportation Access'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop'
      ]
    },
    '3': {
      title: 'Industrial Facility',
      category: 'Industrial Engineering',
      description: 'A state-of-the-art manufacturing facility designed for maximum efficiency and worker safety. This project incorporates advanced automation systems and sustainable industrial practices.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&h=800&fit=crop',
      year: '2024',
      location: 'Industrial Zone',
      client: 'Advanced Manufacturing Corp',
      area: '320,000 sq ft',
      status: 'Completed',
      tags: ['Automation', 'Manufacturing', 'Industrial Design', 'Efficiency'],
      features: [
        'Automated Production Lines',
        'Advanced Safety Systems',
        'Energy Recovery Systems',
        'Flexible Manufacturing Spaces',
        'Worker-Centric Design',
        'Environmental Controls'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=800&h=600&fit=crop'
      ]
    }
  };

  const project = projectData[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl">Project Not Found</h2>
          <Button onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button onClick={onBack} variant="ghost" className="mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>

        {/* Hero Section */}
        <div className="space-y-8 mb-12">
          <div className="relative rounded-lg overflow-hidden">
            <ImageWithFallback
              src={project.image}
              alt={project.title}
              className="w-full h-96 lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end">
              <div className="p-8 text-white space-y-4">
                <Badge variant="secondary" className="mb-2">
                  {project.category}
                </Badge>
                <h1 className="text-4xl lg:text-5xl">{project.title}</h1>
                <p className="text-xl text-white/90 max-w-3xl">{project.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Info Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Project Details */}
            <Card>
              <CardContent className="p-8 space-y-6">
                <h2 className="text-2xl">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="space-y-4">
                  <h3 className="text-xl">Key Features</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {project.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl">Technologies & Approaches</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: string, index: number) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Gallery */}
            <Card>
              <CardContent className="p-8 space-y-6">
                <h2 className="text-2xl">Project Gallery</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.gallery.map((image: string, index: number) => (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <ImageWithFallback
                        src={image}
                        alt={`${project.title} gallery ${index + 1}`}
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                <h3 className="text-xl">Project Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Completed</p>
                      <p>{project.year}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p>{project.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Client</p>
                      <p>{project.client}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Area</p>
                      <p>{project.area}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl">Status</h3>
                <Badge variant="default" className="w-fit">
                  {project.status}
                </Badge>
                <p className="text-sm text-muted-foreground">
                  This project has been successfully completed and is operational.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}