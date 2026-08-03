import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Trophy, Calendar, Star } from 'lucide-react';
import { motion } from 'motion/react';

export function AwardsPage() {
  const awards = [
    {
      id: '1',
      title: 'Engineering Excellence Award',
      organization: 'International Engineering Society',
      year: '2024',
      category: 'Structural Engineering',
      project: 'Modern Office Complex',
      description: 'Recognized for outstanding innovation in sustainable structural design and smart building integration.',
      image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&h=600&fit=crop',
      level: 'International',
      type: 'Excellence'
    },
    {
      id: '2',
      title: 'Green Building of the Year',
      organization: 'Sustainable Architecture Council',
      year: '2024',
      category: 'Environmental Design',
      project: 'Residential Tower Design',
      description: 'Awarded for exceptional environmental performance and innovative green design solutions.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
      level: 'National',
      type: 'Environmental'
    },
    {
      id: '3',
      title: 'Innovation in Healthcare Design',
      organization: 'Healthcare Facilities Association',
      year: '2023',
      category: 'Healthcare Architecture',
      project: 'Healthcare Center',
      description: 'Honored for creating healing environments that enhance patient outcomes and operational efficiency.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
      level: 'National',
      type: 'Innovation'
    },
    {
      id: '4',
      title: 'Best Industrial Design',
      organization: 'Manufacturing Engineering Institute',
      year: '2024',
      category: 'Industrial Engineering',
      project: 'Industrial Facility',
      description: 'Recognized for excellence in industrial facility design with focus on automation and worker safety.',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&h=600&fit=crop',
      level: 'Regional',
      type: 'Design'
    },
    {
      id: '5',
      title: 'Educational Facility Excellence',
      organization: 'Educational Design Association',
      year: '2023',
      category: 'Educational Architecture',
      project: 'Educational Campus',
      description: 'Awarded for creating inspiring learning environments that foster creativity and collaboration.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      level: 'National',
      type: 'Excellence'
    },
    {
      id: '6',
      title: 'Urban Planning Excellence',
      organization: 'City Planning Institute',
      year: '2024',
      category: 'Urban Design',
      project: 'Mixed-Use Development',
      description: 'Recognized for outstanding contribution to community development and urban revitalization.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop',
      level: 'Local',
      type: 'Planning'
    }
  ];

  const certifications = [
    {
      title: 'LEED Accredited Professional',
      organization: 'U.S. Green Building Council',
      level: 'BD+C',
      year: '2020-2025'
    },
    {
      title: 'Professional Engineer License',
      organization: 'State Engineering Board',
      level: 'Structural',
      year: 'Active'
    },
    {
      title: 'Certified Construction Manager',
      organization: 'Construction Management Association',
      level: 'CCM',
      year: '2019-2024'
    },
    {
      title: 'Building Information Modeling Certified',
      organization: 'BIM Institute',
      level: 'Professional',
      year: '2021-2026'
    }
  ];

  const getAwardIcon = (type: string) => {
    switch (type) {
      case 'Excellence':
        return <Trophy className="h-6 w-6" />;
      case 'Innovation':
        return <Star className="h-6 w-6" />;
      default:
        return <Award className="h-6 w-6" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'International':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      case 'National':
        return 'bg-gradient-to-r from-blue-500 to-purple-500';
      case 'Regional':
        return 'bg-gradient-to-r from-green-500 to-teal-500';
      default:
        return 'bg-gradient-to-r from-gray-500 to-slate-500';
    }
  };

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
          <h1 className="text-4xl lg:text-5xl">Awards & Recognition</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our commitment to excellence has been recognized by leading organizations in the engineering and architecture industry.
          </p>
        </motion.div>

        {/* Awards Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-8 mb-16"
        >
          <h2 className="text-3xl text-center">Recent Awards</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={award.image}
                      alt={award.project}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Level Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white text-sm font-medium ${getLevelColor(award.level)}`}>
                      {award.level}
                    </div>
                    
                    {/* Award Icon */}
                    <div className="absolute bottom-4 left-4 text-white">
                      {getAwardIcon(award.type)}
                    </div>
                  </div>
                  
                  <CardHeader className="space-y-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg leading-tight">
                        {award.title}
                      </CardTitle>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{award.year}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {award.organization}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {award.description}
                    </p>
                    
                    <div className="space-y-2">
                      <Badge variant="outline" className="w-fit">
                        {award.category}
                      </Badge>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Project: </span>
                        <span className="font-medium">{award.project}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-8"
        >
          <h2 className="text-3xl text-center">Professional Certifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-primary/5 to-accent/10">
                  <CardContent className="space-y-4">
                    <div className="flex justify-center text-primary">
                      <Award className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-medium text-sm leading-tight">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {cert.organization}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {cert.level}
                      </Badge>
                      <p className="text-xs text-muted-foreground">
                        {cert.year}
                      </p>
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
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16 space-y-6 bg-gradient-to-r from-primary/5 to-accent/10 rounded-lg p-12"
        >
          <h2 className="text-3xl">Award-Winning Excellence for Your Project</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            When you choose EngiWorks, you're choosing a team with proven excellence and industry recognition. 
            Let us bring this same level of quality to your next project.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Start Your Award-Winning Project
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}