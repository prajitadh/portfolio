import { useEffect, useState } from 'react';
import { Navbar } from '@/src/components/Navbar';
import { HeroSection } from '@/src/components/HeroSection';
import { ProjectsSection } from '@/src/components/ProjectsSection';
import { ExperienceSection } from '@/src/components/ExperienceSection';
import { SkillsSection } from '@/src/components/SkillsSection';
import { EducationSection } from '@/src/components/EducationSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Separator } from '@/src/components/ui/separator';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light mode if storage is unavailable
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage write failures
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <HeroSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator />
        </div>

        <ProjectsSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator />
        </div>

        <ExperienceSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator />
        </div>

        <SkillsSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator />
        </div>

        <EducationSection />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator />
        </div>

        <ContactSection />
      </main>
    </div>
  );
}
