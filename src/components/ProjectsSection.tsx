import { useState } from 'react';
import { ArrowUpRight, FileText, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '@/src/data/portfolioData';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Separator } from '@/src/components/ui/separator';
import { Tabs, TabsList, TabsTrigger } from '@/src/components/ui/tabs';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const { title, description, categories, items } = PORTFOLIO_DATA.projectsSection;

  const filteredProjects =
    selectedCategory === 'All'
      ? items
      : items.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-base text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <Tabs
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          className="w-full md:w-auto"
        >
          <TabsList aria-label="Filter projects by category">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="flex flex-col justify-between hover:-translate-y-0.5 hover:border-ring/60"
          >
            <div>
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Badge variant="muted" className="font-mono text-[11px]">
                    {project.badgeLabel}
                  </Badge>
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="pt-1.5">{project.summary}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {project.publicationUrl && (
                  <div className="rounded-lg border border-border bg-muted/40 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {project.publicationVenue}
                        </p>
                        <a
                          href={project.publicationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline underline-offset-4"
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Read Published Paper (PDF)</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </div>

            <CardFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActiveProject(project)}
                className="w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  View Architecture &amp; Details
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Architecture & Case Study Dialog */}
      <Dialog open={Boolean(activeProject)} onOpenChange={(open) => !open && setActiveProject(null)}>
        <DialogContent>
          {activeProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="muted" className="font-mono text-[11px]">
                    {activeProject.badgeLabel}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {activeProject.category}
                  </span>
                </div>
                <DialogTitle className="pt-1">{activeProject.title}</DialogTitle>
                <DialogDescription>{activeProject.summary}</DialogDescription>
              </DialogHeader>

              <Separator />

              <div className="space-y-5 text-sm">
                <div>
                  <h4 className="font-mono text-xs font-medium text-muted-foreground mb-1.5">
                    Problem
                  </h4>
                  <p className="text-foreground leading-relaxed">{activeProject.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-muted-foreground mb-1.5">
                    Technical Approach
                  </h4>
                  <p className="text-foreground leading-relaxed">{activeProject.approach}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-muted-foreground mb-2">
                    Key Outcomes
                  </h4>
                  <ul className="space-y-1.5 text-foreground">
                    {activeProject.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-primary"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeProject.publicationUrl && (
                  <div className="rounded-lg border border-border bg-secondary/40 p-4 space-y-2">
                    <p className="font-mono text-xs text-muted-foreground">
                      Peer-Reviewed Publication Citation
                    </p>
                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      {activeProject.citation}
                    </p>
                    <a
                      href={activeProject.publicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>Open Full Paper PDF (conference.ioe.edu.np)</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <Separator />

                <div>
                  <h4 className="font-mono text-xs font-medium text-muted-foreground mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-mono text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
