import { ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Badge } from '@/src/components/ui/badge';
import { Card, CardContent } from '@/src/components/ui/card';
import { Separator } from '@/src/components/ui/separator';

export function EducationSection() {
  const {
    title,
    description,
    academicTitle,
    workshopsTitle,
    academicItems,
    workshops,
  } = PORTFOLIO_DATA.educationSection;

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
        <p className="mt-2 text-base text-muted-foreground leading-relaxed">{description}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left Column: Academic Background & Publication */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {academicTitle}
          </h3>

          <div className="space-y-4">
            {academicItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-5 space-y-2.5">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <h4 className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {item.title}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground">{item.institution}</p>

                  {item.metric && (
                    <div className="pt-0.5">
                      <Badge variant="muted" className="font-mono text-xs tabular-nums">
                        {item.metric}
                      </Badge>
                    </div>
                  )}

                  {item.isPublication && item.paperUrl && (
                    <div className="pt-1 space-y-2.5">
                      <Separator />
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        {item.paperCode && (
                          <span className="font-mono text-xs text-muted-foreground">
                            Paper ID: {item.paperCode}
                          </span>
                        )}
                        <a
                          href={item.paperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>View Published Paper (PDF)</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Column: Specialized Workshops & Certifications */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {workshopsTitle}
          </h3>

          <Card>
            <CardContent className="p-0 divide-y divide-border">
              {workshops.map((workshop) => (
                <div
                  key={workshop.id}
                  className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {workshop.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{workshop.provider}</p>
                  </div>

                  {workshop.status && (
                    <Badge
                      variant={workshop.status === 'Certified' ? 'secondary' : 'outline'}
                      className="font-mono text-xs self-start sm:self-center"
                    >
                      {workshop.status}
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
