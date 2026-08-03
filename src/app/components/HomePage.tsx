import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Building, Cog, Lightbulb } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
  onProjectSelect: (projectId: string) => void;
}

export function HomePage({ onPageChange, onProjectSelect }: HomePageProps) {
  const featuredProjects = [
    {
      id: '1',
      title: 'Modern Office Complex',
      category: 'Commercial Architecture',
      description: 'A sustainable 15-story office building with innovative energy systems.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      tags: ['Sustainable Design', 'LEED Certified', 'Steel Frame']
    },
    {
      id: '2',
      title: 'Residential Tower Design',
      category: 'Residential',
      description: 'Luxury residential tower with smart home integration and green spaces.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      tags: ['Smart Home', 'Green Design', 'Urban Living']
    },
    {
      id: '3',
      title: 'Industrial Facility',
      category: 'Industrial Engineering',
      description: 'State-of-the-art manufacturing facility with automated systems.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&h=600&fit=crop',
      tags: ['Automation', 'Manufacturing', 'Industrial Design']
    }
  ];

  const services = [
    {
      icon: <Building className="h-8 w-8" />,
      title: 'Architectural Design',
      description: 'Complete architectural solutions from concept to construction documentation.'
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: 'Structural Engineering',
      description: 'Advanced structural analysis and design for all types of buildings.'
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: 'Engineering Consulting',
      description: 'Expert consulting on complex engineering challenges and solutions.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/10 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl tracking-tight">
                  Engineering Excellence in Every Design
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  Transforming ideas into reality through innovative engineering solutions and architectural brilliance. 
                  From concept to completion, we deliver projects that exceed expectations.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => onPageChange('projects')} className="group">
                  View Our Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => onPageChange('contact')}>
                  Get In Touch
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop"
                alt="Engineering and architecture projects"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl">Our Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We offer comprehensive engineering and architectural services tailored to your unique requirements.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center text-primary">
                    {service.icon}
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover some of our most impactful engineering and architectural achievements.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
                    onClick={() => onProjectSelect(project.id)}>
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="w-fit">
                      {project.category}
                    </Badge>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => onPageChange('projects')} variant="outline" size="lg">
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl">About Our Practice</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  With over 15 years of experience in engineering and architecture, our team brings together 
                  innovative design thinking and technical expertise to create exceptional built environments.
                </p>
                <p>
                  We specialize in sustainable design practices, cutting-edge engineering solutions, and 
                  creating spaces that enhance the human experience while respecting environmental considerations.
                </p>
                <p>
                  Our portfolio spans commercial, residential, and industrial projects, each tailored to meet 
                  the unique challenges and opportunities of our clients' visions.
                </p>
              </div>
              <Button onClick={() => onPageChange('about')} variant="outline">
                Learn More About Us
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
                alt="Our team at work"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}