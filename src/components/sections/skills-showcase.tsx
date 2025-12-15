import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Code2, Smartphone } from 'lucide-react';

const skills = [
  {
    icon: <BrainCircuit className="w-10 h-10 text-accent-foreground" />,
    title: 'Problem Solving',
    description: 'Deconstructing complex challenges into manageable parts and architecting effective, scalable solutions.',
  },
  {
    icon: <Smartphone className="w-10 h-10 text-accent-foreground" />,
    title: 'Android App Development',
    description: 'Crafting intuitive and performant native mobile applications for the Android platform.',
  },
  {
    icon: <Code2 className="w-10 h-10 text-accent-foreground" />,
    title: 'Web Development',
    description: 'Building responsive and dynamic websites and web applications using modern technologies.',
  },
];

const SkillsShowcase = () => {
  return (
    <section id="skills-showcase" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">What I Do</h2>
        <p className="text-muted-foreground md:text-lg">My core areas of expertise.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {skills.map((skill) => (
          <Card key={skill.title} className="text-center transition-transform transform hover:-translate-y-2 duration-300 shadow-md hover:shadow-xl flex flex-col">
            <CardHeader className="items-center">
              <div className="p-4 rounded-full bg-accent mb-4">
                {skill.icon}
              </div>
              <CardTitle>{skill.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{skill.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default SkillsShowcase;
