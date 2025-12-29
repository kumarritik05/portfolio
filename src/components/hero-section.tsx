"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Github, Linkedin } from 'lucide-react';
import { profile } from '@/lib/data';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary/10 -z-10"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-6 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-foreground">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl font-medium text-primary font-headline">
              {profile.title}
            </p>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
              {profile.summary}
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="hover:bg-primary/20 hover:text-primary">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="icon" className="hover:bg-primary/20 hover:text-primary">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </a>
            </div>
          </motion.div>
          <motion.div 
            className="flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full animate-pulse blur-2xl opacity-30"></div>
              <Card className="relative rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl w-full h-full bg-card/50 backdrop-blur-sm card-shine">
                <CardContent className="p-0">
                  <Image
                    src={profile.avatar.src}
                    alt={profile.name}
                    width={400}
                    height={400}
                    priority
                    className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={profile.avatar.hint}
                  />
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}