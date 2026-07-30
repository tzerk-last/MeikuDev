import { Header, SkipLink } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { PublishedSoftware } from '@/components/PublishedSoftware';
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
        <PublishedSoftware />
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
