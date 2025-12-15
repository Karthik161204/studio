
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Users } from 'lucide-react';

const technicalSkills = ['Java', 'Python', 'C', 'Android App Development'];
const professionalSkills = ['Communication', 'Teamwork', 'Problem Solving', 'Adaptability', 'Leadership'];

const SkillsBadges = () => {
  return (
    <section id="skills" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">My Skillset</h2>
        <p className="text-muted-foreground md:text-lg">The tools and competencies I bring to the table.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <Card className="shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col">
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                <div className="p-3 bg-primary/20 rounded-full"><Code className="w-6 h-6 text-primary" /></div>
                <CardTitle>Technical Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-3">
                    {technicalSkills.map((skill) => (
                    <Badge key={skill} className="text-base px-4 py-2" variant="default">{skill}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col">
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                <div className="p-3 bg-secondary/20 rounded-full"><Users className="w-6 h-6 text-secondary-foreground" /></div>
                <CardTitle>Professional Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-3">
                    {professionalSkills.map((skill) => (
                    <Badge key={skill} className="text-base px-4 py-2" variant="secondary">{skill}</Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SkillsBadges;
