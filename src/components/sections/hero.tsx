import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="py-20">
      <div className="container mx-auto">
        <div className="rounded-xl border border-border/20 bg-background/40 p-8 md:p-12 backdrop-blur-sm shadow-lg">
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter font-headline">
                Karthikraj K
              </h1>
              <p className="text-xl md:text-2xl text-accent">
                Computer Science Engineering Student
              </p>
              <div className="space-y-2 text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
                <p>Turning ideas into scalable, real-world software solutions.</p>
                <p>Passionate about building scalable applications that solve real-world problems. Experienced in transforming complex ideas into clean, user-focused digital solutions.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" asChild className="rounded-full">
                  <a href="#projects">
                    View Projects <ExternalLink className="ml-2 h-4 w-4" />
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
