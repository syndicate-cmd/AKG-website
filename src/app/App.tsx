import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { TestimonialsPage } from './components/TestimonialsPage';
import { AwardsPage } from './components/AwardsPage';
import { FeaturesPage } from './components/FeaturesPage';
import { BlogsPage } from './components/BlogsPage';
import { ContactPage } from './components/ContactPage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedProjectId(null);
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project-detail');
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    setCurrentPage('projects');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage 
            onPageChange={handlePageChange}
            onProjectSelect={handleProjectSelect}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'projects':
        return (
          <ProjectsPage 
            onProjectSelect={handleProjectSelect}
          />
        );
      case 'project-detail':
        return selectedProjectId ? (
          <ProjectDetailPage 
            projectId={selectedProjectId}
            onBack={handleBackToProjects}
          />
        ) : (
          <ProjectsPage onProjectSelect={handleProjectSelect} />
        );
      case 'testimonials':
        return <TestimonialsPage />;
      case 'awards':
        return <AwardsPage />;
      case 'features':
        return <FeaturesPage />;
      case 'blogs':
        return <BlogsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <HomePage 
            onPageChange={handlePageChange}
            onProjectSelect={handleProjectSelect}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={handlePageChange}
      />
      {renderCurrentPage()}
      <Toaster />
    </div>
  );
}