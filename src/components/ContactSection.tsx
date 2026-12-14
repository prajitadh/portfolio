import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Separator } from '@/src/components/ui/separator';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const { contactSection, socials, footer } = PORTFOLIO_DATA;

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(socials.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = socials.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  }

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Card>
          <CardContent className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {contactSection.title}
                </h2>
                <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
                  {contactSection.description}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <Button type="button" onClick={handleCopyEmail}>
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </Button>

                  <a
                    href={`mailto:${socials.email}`}
                    className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs sm:text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span>{socials.email}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3 lg:border-l lg:border-border lg:pl-8">
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm transition-colors hover:bg-accent"
                >
                  <span className="inline-flex items-center gap-2.5 text-foreground font-medium">
                    <Linkedin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span className="font-mono text-xs sm:text-sm">{socials.linkedinDisplay}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>

                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm transition-colors hover:bg-accent"
                >
                  <span className="inline-flex items-center gap-2.5 text-foreground font-medium">
                    <Github className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span className="font-mono text-xs sm:text-sm">{socials.githubDisplay}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${socials.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm transition-colors hover:bg-accent"
                >
                  <span className="inline-flex items-center gap-2.5 text-foreground font-medium">
                    <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span className="font-mono text-xs sm:text-sm tabular-nums">{socials.phone}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <Separator className="mb-8" />
        <p className="text-center font-mono text-xs text-muted-foreground">{footer.text}</p>
      </footer>
    </>
  );
}
