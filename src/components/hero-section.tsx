import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '@/lib/data';

export function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in-0 zoom-in-95 duration-700">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl font-medium text-accent font-headline">
              {profile.title}
            </p>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              {profile.summary}
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </a>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse blur-xl opacity-20"></div>
              <Card className="relative rounded-full overflow-hidden border-4 border-primary/10 shadow-2xl w-full h-full">
                <CardContent className="p-0">
                  <Image
                    src={profile.avatar.src}
                    alt={profile.name}
                    width={400}
                    height={400}
                    priority
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                    data-ai-hint={profile.avatar.hint}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
