import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const technicalSkills = ['Java', 'Python', 'C', 'Android', 'Kotlin', 'Firebase', 'Node.js', 'OpenCV', 'TensorFlow', 'Flask'];
const professionalSkills = ['Communication', 'Teamwork', 'Problem Solving', 'Adaptability', 'Leadership'];

const SkillsBadges = () => {
  return (
    <section id="skills" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">My Skillset</h2>
        <p className="text-muted-foreground md:text-lg">The tools and competencies I bring to the table.</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">Technical Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {technicalSkills.map((skill) => (
                    <Badge key={skill} className="text-base px-4 py-2" variant="default">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">Professional Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {professionalSkills.map((skill) => (
                    <Badge key={skill} className="text-base px-4 py-2" variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SkillsBadges;
