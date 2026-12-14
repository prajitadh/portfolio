import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Separator } from '@/src/components/ui/separator';

export function SkillsSection() {
  const { title, description, groups } = PORTFOLIO_DATA.skillsSection;

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
        <p className="mt-2 text-base text-muted-foreground leading-relaxed">{description}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {groups.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold">{group.title}</CardTitle>
            </CardHeader>

            <div className="px-6">
              <Separator />
            </div>

            <CardContent className="pt-5">
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="font-mono text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
