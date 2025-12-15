import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, ExternalLink } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');
  
  return (
    <section id="home" className="py-20">
      <div className="container mx-auto">
        <div className="rounded-xl border border-border/20 bg-background/40 p-8 md:p-12 backdrop-blur-sm shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-12">
            <div className="md:col-span-1 flex justify-center">
              {profileImage && (
                <Image
                  src={profileImage.imageUrl}
                  alt="Karthikraj K"
                  width={400}
                  height={400}
                  className="rounded-lg shadow-lg w-48 h-48 md:w-64 md:h-64 object-cover"
                  data-ai-hint={profileImage.imageHint}
                />
              )}
            </div>
            <div className="md:col-span-2 text-center md:text-left space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter font-headline">
                Jeba Joshua A
              </h1>
              <p className="text-xl md:text-2xl text-accent">
                Computer Science Engineering Student
              </p>
              <div className="space-y-2 text-base md:text-lg text-muted-foreground">
                <p>Turning ideas into scalable, real-world software solutions.</p>
                <p>Passionate about building scalable applications that solve real-world problems. Experienced in transforming complex ideas into clean, user-focused digital solutions.</p>
              </div>
              <p className="text-sm md:text-base text-foreground/60">
                Full-Stack Development • Problem Solving • System Design • AI-Driven Applications
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Button size="lg" asChild>
                  <a href="#projects">
                    View Projects <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href="/resume.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
