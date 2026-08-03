import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, Calendar, User, Clock, ArrowRight, Filter } from 'lucide-react';
import { motion } from 'motion/react';

export function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const blogPosts = [
    {
      id: '1',
      title: 'The Future of Sustainable Architecture: Trends for 2024',
      excerpt: 'Explore the latest innovations in green building design and how they\'re shaping the future of sustainable construction.',
      content: 'Sustainable architecture continues to evolve with new technologies and methodologies...',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
      category: 'Sustainability',
      author: 'Dr. Sarah Chen',
      authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b613905b?w=100&h=100&fit=crop',
      publishDate: '2024-01-15',
      readTime: '5 min read',
      tags: ['Green Building', 'LEED', 'Energy Efficiency', 'Innovation']
    },
    {
      id: '2',
      title: 'Smart Building Technologies: IoT Integration in Modern Construction',
      excerpt: 'How Internet of Things devices are revolutionizing building management and creating more efficient, responsive environments.',
      content: 'The integration of IoT technologies in modern buildings is transforming how we interact with built environments...',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      category: 'Technology',
      author: 'Michael Rodriguez',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      publishDate: '2024-01-10',
      readTime: '7 min read',
      tags: ['IoT', 'Smart Buildings', 'Automation', 'Technology']
    },
    {
      id: '3',
      title: 'Structural Engineering Challenges in High-Rise Construction',
      excerpt: 'An in-depth look at the unique structural considerations when designing and building skyscrapers and tall buildings.',
      content: 'High-rise construction presents unique challenges that require innovative engineering solutions...',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      category: 'Engineering',
      author: 'Prof. David Kim',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      publishDate: '2024-01-05',
      readTime: '8 min read',
      tags: ['Structural Engineering', 'High-Rise', 'Construction', 'Design']
    },
    {
      id: '4',
      title: 'Healthcare Facility Design: Creating Healing Environments',
      excerpt: 'Best practices for designing healthcare facilities that promote patient wellbeing and operational efficiency.',
      content: 'Healthcare facility design requires a deep understanding of medical workflows and patient needs...',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
      category: 'Healthcare',
      author: 'Dr. Emily Davis',
      authorImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop',
      publishDate: '2023-12-28',
      readTime: '6 min read',
      tags: ['Healthcare Design', 'Patient Care', 'Medical Facilities', 'Architecture']
    },
    {
      id: '5',
      title: 'The Role of BIM in Modern Construction Projects',
      excerpt: 'Building Information Modeling is transforming how we plan, design, and execute construction projects.',
      content: 'BIM technology has revolutionized the construction industry by providing comprehensive digital representations...',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop',
      category: 'Technology',
      author: 'Jennifer Wang',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      publishDate: '2023-12-22',
      readTime: '9 min read',
      tags: ['BIM', 'Digital Construction', 'Project Management', 'Technology']
    },
    {
      id: '6',
      title: 'Seismic Design Considerations for Modern Buildings',
      excerpt: 'Understanding earthquake-resistant design principles and their application in contemporary architecture.',
      content: 'Seismic design is crucial for building safety in earthquake-prone regions...',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&h=600&fit=crop',
      category: 'Engineering',
      author: 'Dr. Robert Lee',
      authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
      publishDate: '2023-12-15',
      readTime: '7 min read',
      tags: ['Seismic Design', 'Safety', 'Structural Engineering', 'Building Codes']
    }
  ];

  const categories = ['All', 'Sustainability', 'Technology', 'Engineering', 'Healthcare', 'Design'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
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
          <h1 className="text-4xl lg:text-5xl">Engineering Insights</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest trends, innovations, and insights from the world of engineering and architecture.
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
                placeholder="Search articles..."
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

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-2xl mb-8">Featured Article</h2>
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-500 border-0 bg-gradient-to-br from-background to-accent/5">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <ImageWithFallback
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="backdrop-blur-sm bg-background/80">
                      {filteredPosts[0].category}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl lg:text-3xl leading-tight">
                      {filteredPosts[0].title}
                    </h3>
                    <p className="text-muted-foreground">
                      {filteredPosts[0].excerpt}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{filteredPosts[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(filteredPosts[0].publishDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{filteredPosts[0].readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {filteredPosts[0].tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button className="group">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Blog Posts Grid */}
        <div className="space-y-8">
          <h2 className="text-2xl">Latest Articles</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-background to-accent/5 group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="backdrop-blur-sm bg-background/80">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader className="space-y-3">
                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <ImageWithFallback
                        src={post.authorImage}
                        alt={post.author}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium">{post.author}</div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{formatDate(post.publishDate)}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {post.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{post.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">No articles found matching your criteria.</p>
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

        {/* Newsletter Signup */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16 space-y-6 bg-gradient-to-r from-primary/5 to-accent/10 rounded-lg p-12"
        >
          <h2 className="text-3xl">Stay Updated</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest insights and updates from the engineering and architecture world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Input 
              placeholder="Enter your email"
              className="flex-1"
            />
            <Button>Subscribe</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}