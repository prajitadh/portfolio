import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';

function withBasePath(assetPath: string) {
  const base = import.meta.env.BASE_URL || '/';
  return assetPath.startsWith('/') ? `${base.replace(/\/$/, '')}${assetPath}` : assetPath;
}

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const { hero, socials } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <Badge variant="muted" className="font-mono text-xs font-normal tracking-tight mb-5">
            {hero.eyebrow}
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] leading-[1.08]">
            {hero.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-primary sm:text-xl leading-snug">
            {hero.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {hero.primaryCta.label}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={withBasePath(hero.secondaryCta.href)}
              download
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-border bg-card px-5 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Button type="button" variant="outline" size="icon" className="h-9 w-9" tabIndex={-1}>
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Button type="button" variant="outline" size="icon" className="h-9 w-9" tabIndex={-1}>
                <Github className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>

            <a
              href={`mailto:${socials.email}`}
              aria-label={`Email ${socials.email}`}
              title={socials.email}
            >
              <Button type="button" variant="outline" size="icon" className="h-9 w-9" tabIndex={-1}>
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Button>
            </a>

            <span className="ml-1 font-mono text-xs text-muted-foreground hidden sm:inline">
              {socials.linkedinDisplay}
            </span>
          </div>
        </div>

        {/* Right Column: Profile Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative aspect-square w-full max-w-[360px] lg:max-w-[400px] overflow-hidden rounded-2xl border border-border bg-card">
            {!imageFailed ? (
              <img
                src={withBasePath(hero.profileImage)}
                alt={`${hero.name} portrait`}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-between p-6 bg-secondary/45 text-foreground select-none">
                <div className="flex w-full items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span>PORTRAIT</span>
                  <span>/images/profile.jpeg</span>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-border bg-card">
                    <span className="font-mono text-4xl font-medium tracking-tight text-primary">
                      {hero.initials}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-medium text-foreground">{hero.name}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    Computer Engineer
                  </p>
                </div>

                <div className="flex w-full items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                  <span>Kathmandu, NP</span>
                  <span>27.7172° N</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
