import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Zap, Shield, Users, Lightbulb, Target, Globe, 
  CheckCircle, Star, Award, TrendingUp, Clock, Leaf 
} from 'lucide-react';
import { motion } from 'motion/react';

export function FeaturesPage() {
  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Advanced Technology Integration',
      description: 'Cutting-edge BIM modeling, AI-powered design optimization, and smart building systems.',
      items: ['3D/4D BIM Modeling', 'AI Design Optimization', 'IoT Integration', 'Smart Building Systems']
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Quality Assurance',
      description: 'Rigorous quality control processes and industry-leading safety standards.',
      items: ['ISO 9001 Certified', 'Third-party Inspections', 'Safety Protocols', 'Quality Audits']
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Expert Team',
      description: 'Licensed professionals with decades of combined experience across multiple disciplines.',
      items: ['Licensed Engineers', 'Certified Architects', 'Project Managers', 'Technical Specialists']
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: 'Innovation Focus',
      description: 'Pioneering new methodologies and sustainable solutions for complex challenges.',
      items: ['Research & Development', 'Sustainable Design', 'Innovation Labs', 'Technology Partnerships']
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Project Management Excellence',
      description: 'Proven methodologies ensuring on-time and on-budget project delivery.',
      items: ['Agile Project Management', 'Risk Assessment', 'Timeline Optimization', 'Budget Control']
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Standards',
      description: 'Adherence to international building codes and environmental regulations.',
      items: ['International Codes', 'Environmental Compliance', 'Global Best Practices', 'Standard Certifications']
    }
  ];

  const recognitions = [
    {
      title: 'Industry Leader in Sustainable Design',
      organization: 'Green Building Council',
      year: '2024',
      description: 'Recognized as a pioneer in eco-friendly engineering solutions with over 50 LEED certified projects.',
      icon: <Leaf className="h-6 w-6" />,
      metric: '50+ LEED Projects'
    },
    {
      title: 'Top Engineering Firm',
      organization: 'Engineering News-Record',
      year: '2023-2024',
      description: 'Ranked among the top 100 engineering firms for innovation and project excellence.',
      icon: <TrendingUp className="h-6 w-6" />,
      metric: 'Top 100 Ranking'
    },
    {
      title: 'Safety Excellence Award',
      organization: 'Occupational Safety Association',
      year: '2024',
      description: 'Outstanding safety record with zero incidents across all projects for three consecutive years.',
      icon: <Shield className="h-6 w-6" />,
      metric: '0 Incidents 3 Years'
    },
    {
      title: 'Innovation in Technology',
      organization: 'Construction Technology Institute',
      year: '2024',
      description: 'Leading adoption of AI and machine learning in structural design and project management.',
      icon: <Zap className="h-6 w-6" />,
      metric: 'AI-Powered Design'
    },
    {
      title: 'Client Satisfaction Excellence',
      organization: 'Independent Survey',
      year: '2024',
      description: 'Achieved 98% client satisfaction rate with 95% of clients choosing us for repeat projects.',
      icon: <Star className="h-6 w-6" />,
      metric: '98% Satisfaction'
    },
    {
      title: 'On-Time Delivery Champion',
      organization: 'Project Management Institute',
      year: '2023-2024',
      description: 'Exceptional project delivery record with 99% of projects completed on or ahead of schedule.',
      icon: <Clock className="h-6 w-6" />,
      metric: '99% On-Time'
    }
  ];

  const capabilities = [
    {
      category: 'Structural Engineering',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop',
      description: 'Advanced structural analysis and design for complex buildings and infrastructure.',
      services: ['Seismic Design', 'Steel & Concrete Structures', 'Foundation Engineering', 'Structural Health Monitoring']
    },
    {
      category: 'Sustainable Design',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
      description: 'Environmentally responsible design solutions that minimize ecological impact.',
      services: ['LEED Certification', 'Energy Modeling', 'Green Building Materials', 'Renewable Energy Integration']
    },
    {
      category: 'Smart Building Technology',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      description: 'Integration of IoT, automation, and intelligent building management systems.',
      services: ['Building Automation', 'IoT Sensors', 'Energy Management', 'Predictive Maintenance']
    },
    {
      category: 'Project Management',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      description: 'Comprehensive project oversight from conception to completion.',
      services: ['Construction Management', 'Risk Assessment', 'Quality Control', 'Stakeholder Coordination']
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h1 className="text-4xl lg:text-5xl">Features & Recognitions</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover what sets EngiWorks apart in the engineering and architecture industry through our innovative features and industry recognition.
          </p>
        </motion.div>

        {/* Key Features */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-8 mb-20"
        >
          <h2 className="text-3xl text-center">Key Features & Capabilities</h2>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5">
                  <CardHeader className="space-y-4">
                    <div className="flex justify-center text-primary">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-center text-lg">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-center text-sm">
                      {feature.description}
                    </p>
                    <div className="space-y-2">
                      {feature.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Industry Recognitions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-8 mb-20"
        >
          <h2 className="text-3xl text-center">Industry Recognitions</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {recognitions.map((recognition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-r from-primary/5 to-accent/10">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 text-primary bg-primary/10 p-3 rounded-lg">
                        {recognition.icon}
                      </div>
                      <div className="space-y-3 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-lg leading-tight">
                            {recognition.title}
                          </h3>
                          <Badge variant="outline" className="text-xs">
                            {recognition.year}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {recognition.organization}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {recognition.description}
                        </p>
                        <div className="flex justify-between items-center pt-2">
                          <Badge variant="secondary" className="text-xs">
                            {recognition.metric}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Core Capabilities */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="space-y-8"
        >
          <h2 className="text-3xl text-center">Core Capabilities</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={capability.image}
                      alt={capability.category}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-medium text-lg">{capability.category}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <p className="text-muted-foreground text-sm">
                      {capability.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {capability.services.map((service, serviceIndex) => (
                        <div key={serviceIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                          <span className="text-xs">{service}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16 space-y-6 bg-gradient-to-r from-primary/5 to-accent/10 rounded-lg p-12"
        >
          <h2 className="text-3xl">Experience Our Award-Winning Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to benefit from our industry-leading capabilities and recognized excellence? 
            Let's discuss how our features can enhance your next project.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Explore Our Capabilities
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}