import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { skills } from '@/lib/data';

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in-0 zoom-in-95 duration-700 delay-200">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Skills Matrix</h2>
          <p className="text-lg text-muted-foreground mt-2">My technical proficiency at a glance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillCategory) => {
            const Icon = skillCategory.skills[0]?.icon;
            return (
              <Card key={skillCategory.category} className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-headline text-xl text-primary">
                    {Icon && <Icon className="h-6 w-6 text-accent" />}
                    {skillCategory.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {skillCategory.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-md font-medium text-foreground">{skill.name}</span>
                        <span className="text-sm font-mono text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2 [&>div]:bg-accent" aria-label={`${skill.name} proficiency`} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
