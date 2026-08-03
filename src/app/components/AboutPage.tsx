import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Target, Award, TrendingUp, Globe, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'Chief Executive Officer & Principal Engineer',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b613905b?w=400&h=400&fit=crop',
      experience: '20+ years',
      specialization: 'Structural Engineering, Leadership',
      education: 'PhD Structural Engineering, MIT'
    },
    {
      name: 'Michael Chen',
      position: 'Head of Architecture',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      experience: '18+ years',
      specialization: 'Sustainable Design, Urban Planning',
      education: 'M.Arch, Harvard Graduate School of Design'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Director of Innovation',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
      experience: '15+ years',
      specialization: 'Smart Buildings, IoT Integration',
      education: 'PhD Civil Engineering, Stanford'
    },
    {
      name: 'Robert Williams',
      position: 'Project Management Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      experience: '22+ years',
      specialization: 'Large-scale Projects, Risk Management',
      education: 'MBA Project Management, Wharton'
    }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: 'Excellence',
      description: 'We strive for the highest standards in every project, from initial design to final construction.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Sustainability',
      description: 'Environmental responsibility is at the core of our design philosophy and engineering practices.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaboration',
      description: 'We work closely with clients, communities, and stakeholders to achieve shared goals.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Innovation',
      description: 'We embrace new technologies and methodologies to push the boundaries of what\'s possible.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const milestones = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'EngiWorks established with a vision to transform engineering and architecture.',
      icon: <Globe className="h-6 w-6" />
    },
    {
      year: '2012',
      title: 'First Major Award',
      description: 'Received regional recognition for innovative sustainable design practices.',
      icon: <Award className="h-6 w-6" />
    },
    {
      year: '2015',
      title: '100th Project Milestone',
      description: 'Completed our 100th project, establishing ourselves as industry leaders.',
      icon: <TrendingUp className="h-6 w-6" />
    },
    {
      year: '2018',
      title: 'International Expansion',
      description: 'Extended services internationally with projects across multiple countries.',
      icon: <Globe className="h-6 w-6" />
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Pioneered AI-powered design tools and virtual collaboration platforms.',
      icon: <TrendingUp className="h-6 w-6" />
    },
    {
      year: '2024',
      title: 'Engineering Excellence',
      description: 'Recognized as a top engineering firm with multiple international awards.',
      icon: <Award className="h-6 w-6" />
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
          <h1 className="text-4xl lg:text-5xl">About EngiWorks</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pioneering engineering excellence and architectural innovation for over 15 years, 
            creating exceptional built environments that enhance human experience.
          </p>
        </motion.div>

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
        >
          <div className="space-y-6">
            <h2 className="text-3xl">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2008, EngiWorks has grown from a small engineering consultancy to a 
                full-service architectural and engineering firm. Our team of dedicated professionals 
                brings together decades of experience in structural engineering, sustainable design, 
                and innovative construction methodologies.
              </p>
              <p>
                We specialize in creating exceptional built environments that not only meet functional 
                requirements but also inspire and enhance the human experience. From cutting-edge 
                commercial complexes to sustainable residential developments, our portfolio spans 
                multiple sectors and scales.
              </p>
              <p>
                Our commitment to excellence, innovation, and sustainability has earned us recognition 
                as one of the leading engineering firms in the industry, with over 300 completed 
                projects and numerous awards for design excellence.
              </p>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
              alt="Our team at work"
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8 mb-20"
        >
          <h2 className="text-3xl text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="text-center p-6 h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5">
                  <CardContent className="space-y-4">
                    <div className={`mx-auto w-16 h-16 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center text-white`}>
                      {value.icon}
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Leadership Team */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-8 mb-20"
        >
          <h2 className="text-3xl text-center">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5">
                  <CardContent className="p-6 space-y-4">
                    <div className="relative mx-auto w-24 h-24">
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-medium">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.position}</p>
                      <Badge variant="outline" className="text-xs">
                        {member.experience}
                      </Badge>
                      <p className="text-xs text-muted-foreground">{member.specialization}</p>
                      <p className="text-xs text-muted-foreground">{member.education}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="space-y-8 mb-20"
        >
          <h2 className="text-3xl text-center">Our Journey</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-primary/5 to-accent/10">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {milestone.year}
                      </Badge>
                      <div className="text-primary">
                        {milestone.icon}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{milestone.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{milestone.description}</p>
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
          className="text-center space-y-6 bg-gradient-to-r from-primary/5 to-accent/10 rounded-lg p-12"
        >
          <h2 className="text-3xl">Ready to Work With Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join the hundreds of satisfied clients who have trusted EngiWorks with their most important projects. 
            Let's create something exceptional together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Start Your Project
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-border rounded-lg hover:bg-accent transition-colors"
            >
              View Our Work
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}