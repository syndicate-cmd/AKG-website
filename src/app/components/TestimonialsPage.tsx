import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export function TestimonialsPage() {
  const testimonials = [
    {
      id: '1',
      name: 'Sarah Johnson',
      position: 'CEO',
      company: 'Metropolitan Business Group',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b613905b?w=400&h=400&fit=crop',
      rating: 5,
      content: 'EngiWorks delivered exceptional results on our office complex project. Their attention to detail and innovative sustainable solutions exceeded our expectations. The team was professional, responsive, and delivered on time.',
      project: 'Modern Office Complex',
      date: 'January 2024'
    },
    {
      id: '2',
      name: 'Michael Chen',
      position: 'Project Director',
      company: 'Urban Living Solutions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      rating: 5,
      content: 'The residential tower project was a massive undertaking, and EngiWorks handled it flawlessly. Their smart home integration and green design approach created a truly remarkable living experience for our residents.',
      project: 'Residential Tower Design',
      date: 'December 2023'
    },
    {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      position: 'Facilities Director',
      company: 'Regional Health System',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
      rating: 5,
      content: 'Our healthcare center required specialized knowledge of medical facility design. EngiWorks demonstrated exceptional expertise in creating a healing environment that prioritizes both patient comfort and operational efficiency.',
      project: 'Healthcare Center',
      date: 'March 2022'
    },
    {
      id: '4',
      name: 'Robert Williams',
      position: 'Operations Manager',
      company: 'Advanced Manufacturing Corp',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      rating: 5,
      content: 'The industrial facility design perfectly balanced automation needs with worker safety. EngiWorks understanding of manufacturing processes and their innovative approach to industrial design is unmatched.',
      project: 'Industrial Facility',
      date: 'February 2024'
    },
    {
      id: '5',
      name: 'Jennifer Davis',
      position: 'Campus Planning Director',
      company: 'State University',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      rating: 5,
      content: 'The educational campus project showcased EngiWorks ability to create flexible, inspiring learning environments. Their sustainable design approach and understanding of educational needs was impressive.',
      project: 'Educational Campus',
      date: 'November 2023'
    },
    {
      id: '6',
      name: 'Thomas Anderson',
      position: 'Development Partner',
      company: 'Urban Development Partners',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
      rating: 5,
      content: 'EngiWorks created a mixed-use development that truly serves the community. Their urban planning expertise and ability to integrate multiple functions seamlessly is remarkable. Highly recommended.',
      project: 'Mixed-Use Development',
      date: 'March 2024'
    }
  ];

  const stats = [
    { label: 'Happy Clients', value: '150+' },
    { label: 'Projects Completed', value: '300+' },
    { label: 'Years of Experience', value: '15+' },
    { label: 'Team Members', value: '50+' }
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
          <h1 className="text-4xl lg:text-5xl">What Our Clients Say</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with EngiWorks.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="text-center space-y-2"
            >
              <div className="text-3xl lg:text-4xl text-primary">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5">
                <CardContent className="p-8 space-y-6">
                  {/* Quote Icon */}
                  <div className="flex justify-between items-start">
                    <Quote className="h-8 w-8 text-primary/20" />
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Project Badge */}
                  <Badge variant="outline" className="w-fit">
                    {testimonial.project}
                  </Badge>

                  {/* Client Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <div className="relative">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.position}, {testimonial.company}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {testimonial.date}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16 space-y-6 bg-accent/20 rounded-lg p-12"
        >
          <h2 className="text-3xl">Ready to Join Our Success Stories?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Let's work together to create exceptional engineering and architectural solutions for your next project.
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
              View Our Portfolio
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}