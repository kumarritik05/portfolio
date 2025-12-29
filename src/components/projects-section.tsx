"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data';
import { motion } from 'framer-motion';

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-24 bg-secondary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Project Showcase</h2>
          <p className="text-lg text-muted-foreground mt-2">A selection of my work.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
             <motion.div
             key={project.id}
             initial={{ opacity: 0, y: 50, scale: 0.9 }}
             whileInView={{ opacity: 1, y: 0, scale: 1 }}
             viewport={{ once: true, amount: 0.2 }}
             transition={{ duration: 0.5, delay: index * 0.1 }}
           >
            <Link href={project.link || '#'} legacyBehavior passHref>
              <a target="_blank" rel="noopener noreferrer" className="block group h-full">
                <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-card/60 backdrop-blur-sm border-primary/20 card-shine">
                  <CardHeader className="p-0">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={project.image.src}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={project.image.hint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 flex-grow">
                    <CardTitle className="font-headline text-xl mb-2 flex items-center justify-between text-foreground">
                      {project.title}
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                    </CardTitle>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/70 hover:bg-secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardFooter>
                </Card>
              </a>
            </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}