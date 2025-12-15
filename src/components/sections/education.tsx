import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, School } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const educationData = [
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Higher Education',
    institution: 'Anna University (Expected 2026)',
    details: ['B.E. in Computer Science Engineering'],
    image: PlaceHolderImages.find(img => img.id === 'college-placeholder'),
  },
  {
    icon: <School className="w-8 h-8" />,
    title: 'Schooling',
    institution: 'Holy Cross Matriculation Higher Secondary School, Salem',
    details: ['XII (HSC): 88.3%', 'X (SSLC): 93.2%'],
  },
];

const Education = () => {
  const collegeImage = PlaceHolderImages.find(img => img.id === 'college-placeholder');
  
  return (
    <section id="education" className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Education</h2>
        <p className="text-muted-foreground md:text-lg">My academic journey.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">{educationData[0].icon}</div>
              <div className='flex-1'>
                <CardTitle>{educationData[0].title}</CardTitle>
                <p className="text-muted-foreground">{educationData[0].institution}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-between">
            <div>
              {educationData[0].details.map((detail) => (
                <p key={detail} className="mb-2">{detail}</p>
              ))}
            </div>
            {collegeImage && (
              <div className="mt-4 aspect-video relative rounded-lg overflow-hidden">
                <Image
                  src={collegeImage.imageUrl}
                  alt={collegeImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={collegeImage.imageHint}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/20 rounded-full">{educationData[1].icon}</div>
              <div className='flex-1'>
                <CardTitle>{educationData[1].title}</CardTitle>
                <p className="text-muted-foreground">{educationData[1].institution}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 list-disc list-inside text-foreground/80">
              {educationData[1].details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Education;
