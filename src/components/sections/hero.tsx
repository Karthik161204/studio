
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ExternalLink, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="py-20">
      <div className="container mx-auto">
        <div className="rounded-xl border border-border/20 bg-background/40 p-8 md:p-12 backdrop-blur-sm shadow-lg">
          <div className="grid md:grid-cols-3 items-center gap-8 text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <Image
                src="https://image2url.com/images/1766128494723-d1acc3d3-0cd8-4b0e-8588-f843321231f4.jpg"
                alt="A professional portrait of Karthikraj K."
                width={240}
                height={240}
                className="rounded-full aspect-square object-cover border-4 border-primary/50 shadow-lg"
                data-ai-hint="profile portrait"
              />
            </div>
            <div className="md:col-span-2 space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter font-headline">
                Karthikraj K
              </h1>
              <p className="text-xl md:text-2xl text-accent">
                Computer Science Engineering Student
              </p>
              <div className="space-y-2 text-base md:text-lg text-muted-foreground max-w-3xl">
                <p>Turning ideas into scalable, real-world software solutions.</p>
                <p>Passionate about building scalable applications that solve real-world problems. Experienced in transforming complex ideas into clean, user-focused digital solutions.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <Button size="lg" asChild className="rounded-full">
                  <a href="#projects">
                    View Projects <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" asChild className="rounded-full">
                  <a href="https://drive.google.com/file/d/1NOmQ3dXecfzViQsNm0C048E5neGCcS_W/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                    Resume <Download className="ml-2 h-4 w-4" />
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
