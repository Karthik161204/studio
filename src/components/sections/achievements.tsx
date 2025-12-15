import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Trophy } from 'lucide-react';

const achievements = [
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Hackathons',
    items: ["VisAIon Hacks’25 HACKATHON"],
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Certifications',
    items: [
      'Privacy and Security in Online Social Media – Cisco Networking Academy',
      'Core Java Programming Revisited - Infosys Springboard',
      'MongoDB Basics',
    ],
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Achievements & Certifications</h2>
        <p className="text-muted-foreground md:text-lg">Milestones in my learning journey.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-5xl mx-auto items-stretch">
        {achievements.map((achievement, index) => (
          <Card key={achievement.title} className={`flex flex-col shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 ${index === 0 ? 'md:col-span-2' : 'md:col-span-3'}`}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
              <div className="p-3 bg-accent/50 rounded-full">{achievement.icon}</div>
              <CardTitle>{achievement.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3 list-disc list-inside text-foreground/80">
                {achievement.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
