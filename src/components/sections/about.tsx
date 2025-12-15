import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">About Me</h2>
        <p className="text-muted-foreground md:text-lg">My story and what drives me.</p>
      </div>
      <Card className="max-w-4xl mx-auto shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-6 md:p-8">
          <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
            I'm Karthikraj, a motivated and hardworking Computer Science Engineering student with a passion for building real-world digital solutions. I love exploring new technologies, understanding how things work, and transforming ideas into practical, usable projects.
            <br/><br/>
            I enjoy solving problems, experimenting with new tools, and continuously improving my technical and creative skills. Whether it’s working on app prototypes, AI experiments, or web platforms, I focus on creating meaningful solutions.
            <br/><br/>
            With strong communication, teamwork, leadership, and adaptability, I thrive in collaborative environments and enjoy taking on challenges that help me grow both personally and professionally.
          </p>
        </CardContent>
      </Card>
    </section>
  );
};

export default About;
