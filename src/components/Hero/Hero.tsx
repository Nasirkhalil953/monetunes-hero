import { HeroCopy } from './HeroCopy';
import { HubDiagram } from './HubDiagram';
import { SocietyMarquee } from './SocietyMarquee';

export function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="overflow-x-clip">
        <div className="mx-auto grid max-w-content items-start gap-14 px-6 pb-14 pt-12 md:pb-16 md:pt-20 lg:grid-cols-2 lg:gap-10 lg:pb-20 lg:pt-24 xl:gap-16">
          <HeroCopy />
          <div className="lg:pt-2">
            <HubDiagram />
          </div>
        </div>
      </section>
      <SocietyMarquee />
    </>
  );
}
