import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Blood Connect',
    description: 'In emergency situations, delays in locating suitable blood donors can be life-threatening. Blood Connect addresses this by providing a real-time donor discovery platform integrated with Google Maps, enabling recipients to locate and reach nearby donors instantly. The system sends alerts through push notifications, SMS, direct calls, and WhatsApp. Educational institutions, corporates, and NGOs can register official WhatsApp groups within the app, allowing urgent requests to be broadcast to large networks.',
    technologies: ['Android', 'Kotlin', 'Firebase', 'Google Maps API', 'Node.js'],
    link: '#',
  },
  {
    title: 'FaceVault',
    description: 'FaceVault is a secure facial recognition–based authentication system designed to enhance identity verification and access control. The system captures and processes facial features using computer vision techniques and compares them with securely stored facial data to verify users in real time. FaceVault eliminates the need for traditional passwords, providing a faster and more reliable authentication experience for secure logins, attendance management, and more.',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'Flask', 'REST API'],
    link: '#',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Project Portfolio</h2>
        <p className="text-muted-foreground md:text-lg">A selection of my work.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <Card key={project.title} className={`flex flex-col transition-shadow duration-300 shadow-md hover:shadow-xl ${index === 0 ? 'md:col-span-2' : 'md:col-span-1'}`}>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <CardDescription className="text-base">
                {project.description}
              </CardDescription>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Projects;
