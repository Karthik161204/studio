
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, School } from 'lucide-react';

const educationData = [
  {
    icon: <School className="w-8 h-8" />,
    title: 'Schooling',
    institution: 'Holy Cross Matriculation Higher Secondary School, Salem',
    details: ['X (SSLC): 93.2%', 'XII (HSC): 88.3%'],
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Higher Education',
    institution: 'SRM Easwari Engineering College, Chennai',
    details: ['B.E. in Computer Science and Engineering', 'CGPA : 8.4 / 10 (Current)'],
  },
];

const Education = () => {
  return (
    <section id="education" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Education</h2>
        <p className="text-muted-foreground md:text-lg">My academic journey.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto items-stretch">
        <Card className="lg:col-span-2 flex flex-col shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">{educationData[0].icon}</div>
              <div className='flex-1'>
                <CardTitle>{educationData[0].title}</CardTitle>
                <p className="text-muted-foreground">{educationData[0].institution}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 list-disc list-inside text-foreground/80">
              {educationData[0].details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 flex flex-col overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">{educationData[1].icon}</div>
              <div className='flex-1'>
                <CardTitle>{educationData[1].title}</CardTitle>
                <p className="text-muted-foreground">{educationData[1].institution}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-between">
            <div>
              {educationData[1].details.map((detail) => (
                <p key={detail} className="mb-2 text-lg">{detail}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Education;
