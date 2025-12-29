"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Award } from 'lucide-react';
import { certifications } from '@/lib/data';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.95 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary flex items-center justify-center gap-3">
            <Award className="h-8 w-8 text-accent" />
            Credentials & Certifications
          </h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">
            My commitment to continuous learning and professional development.
          </p>
        </div>

        <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={itemVariants}>
              <Card className="h-full flex flex-col group overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:border-accent/50">
                <CardContent className="p-6 flex flex-col sm:flex-row items-start gap-6">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                     <Image
                        src={cert.logo.src}
                        alt={`${cert.issuer} logo`}
                        width={112}
                        height={112}
                        className="object-contain w-full h-full p-2 bg-secondary rounded-lg border"
                        data-ai-hint={cert.logo.hint}
                      />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-accent text-sm mb-1">{cert.issuer}</p>
                    <h3 className="font-headline text-lg font-bold text-primary mb-2">{cert.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">Issued: {cert.issueDate}</p>
                    {cert.credentialUrl && (
                      <Link href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                        <Button variant="link" className="p-0 h-auto text-sm">
                          View Credential
                          <ArrowUpRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
