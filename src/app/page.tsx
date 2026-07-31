import { Header, SkipLink } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { DeveloperPlatform } from '@/components/DeveloperPlatform';
import {
  About,
  Architecture,
  Contact,
  Education,
  Footer,
  Projects,
  Stack,
} from '@/components/sections';

export default function Page() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="mx-auto max-w-prose px-5">
        <Hero />
        <About />
        <DeveloperPlatform />
        <Architecture />
        <Projects />
        <Stack />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
