"use client";

import React from 'react';
import { skills } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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
  const [activeTab, setActiveTab] = React.useState(skills[0].category);

  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in-0 zoom-in-95 duration-700 delay-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Technical Skills</h2>
          <p className="text-lg text-muted-foreground mt-2">A glimpse into my toolbox.</p>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mx-auto max-w-2xl">
                {skills.map((skillCategory) => (
                    <TabsTrigger key={skillCategory.category} value={skillCategory.category}>
                        {skillCategory.category}
                    </TabsTrigger>
                ))}
            </TabsList>

            {skills.map((skillCategory) => (
                <TabsContent key={skillCategory.category} value={skillCategory.category}>
                    <motion.div
                        key={activeTab} // re-trigger animation when tab changes
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
                    >
                    {skillCategory.skills.map((skill) => {
                        const Icon = skill.icon;
                        return (
                        <motion.div key={skill.name} variants={itemVariants}>
                            <Card className="group flex flex-col items-center justify-center p-4 h-full text-center transition-all duration-300 hover:bg-accent/20 hover:-translate-y-2">
                            <CardContent className="flex flex-col items-center justify-center p-0 gap-3">
                                {Icon && <Icon className="h-10 w-10 text-accent transition-transform duration-300 group-hover:scale-110" />}
                                <span className="text-sm font-medium text-foreground">{skill.name}</span>
                            </CardContent>
                            </Card>
                        </motion.div>
                        );
                    })}
                    </motion.div>
                </TabsContent>
            ))}
        </Tabs>
      </div>
    </section>
  );
}