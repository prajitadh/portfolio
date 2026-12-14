import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';

export function ExperienceSection() {
  const { title, description, items } = PORTFOLIO_DATA.experienceSection;

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
        <p className="mt-2 text-base text-muted-foreground leading-relaxed">{description}</p>
      </div>

      <div className="relative mt-10 pl-6 sm:pl-8">
        {/* Vertical Hairline Timeline Rail */}
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]"
        />

        <div className="space-y-6">
          {items.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline Node Marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] top-6 h-3 w-3 rounded-xs border border-primary bg-card sm:-left-[28px]"
              />

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <CardTitle className="text-lg">{item.role}</CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{item.organization}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <span className="font-mono text-xs tabular-nums text-muted-foreground whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-primary/70"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
