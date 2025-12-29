"use client";

import React from 'react';
import { skills } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            My Technical Arsenal
          </h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">
            A curated collection of technologies I'm proficient in, constantly learning and growing.
          </p>
        </div>
        
        <motion.div 
          className="space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {skills.map((skillCategory) => {
            const CategoryIcon = skillCategory.skills[0]?.icon;
            return (
              <motion.div key={skillCategory.category} variants={itemVariants}>
                <Card className="overflow-hidden bg-card/50 border-2 border-primary/10 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-xl md:text-2xl font-headline font-semibold text-primary mb-6 flex items-center gap-3">
                       {CategoryIcon && <CategoryIcon className="h-6 w-6 text-accent" />} 
                      {skillCategory.category}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {skillCategory.skills.map((skill) => {
                        const Icon = skill.icon;
                        return (
                          <div key={skill.name}>
                             <Badge variant="secondary" className="text-base font-medium px-4 py-2 flex items-center gap-2 border-transparent transition-all hover:bg-accent/20 hover:border-accent/50">
                                {Icon && <Icon className="h-4 w-4" />}
                                {skill.name}
                              </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
