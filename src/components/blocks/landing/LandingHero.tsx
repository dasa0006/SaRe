import { SERVICES } from "@/lib/config/routes";

import { LinkButton } from "../../ui/link-button/LinkButton";
import { TextSplitter } from "../../ui/textSplitter/TextSplitter";

/**
 * Frame 1 is the intro; frame 2 is the scrub target. Every class prefixed
 * `hero-`/`bottom-logo`/`logo-to-name`/`feature-p-` is driven by
 * `useLandingTimelines` and must not be renamed without updating it.
 */
export default function LandingHero() {
  return (
    <section className="hero grid opacity-0">
      {/* Frame 1 */}
      <div className="grid h-screen place-items-center">
        <div className="grid auto-rows-min place-items-center text-center">
          <div className="hero-eyebrow">
            <p className="hero-eybrow text-white text-2xl font-thin font-stretch-condensed">
              Tech løsninger til dig eller din virksomhed
            </p>
          </div>
          <h1 className="hero-header grid text-8xl font-black text-white font-stretch-condensed">
            <span>
              Byg
              <TextSplitter text=" videre," className="hero-header-word" />
            </span>
            <span>
              Byg nyt<span className="text-accent">.</span>
            </span>
          </h1>
        </div>
        <div className="hero-cta">
          <LinkButton
            href={SERVICES}
            size="lg"
            className="bg-accent text-white font-bold text-3xl p-8 font-stretch-condensed"
          >
            SE SERVICES
          </LinkButton>
        </div>

        <div className="w-fit justify-self-start">
          <div className="bottom-logo italic font-black text-6xl">
            <TextSplitter text="Sa" />
            <TextSplitter text="Re" className="text-accent" />
          </div>
        </div>
      </div>

      {/* Frame 2 */}
      <div className="h-screen grid grid-cols-6 snap-start">
        <div className="logo-to-name opacity-0 h-full pl-36 pt-24">
          <div className="flex h-3/4 w-1/12 text-9xl font-thin">
            <p className="h-full w-min break-all leading-24">
              SA<span className="font-bold">LEH</span>
            </p>
            <p className="h-full w-min break-all leading-24 text-primary">
              RE <span className="font-bold">UMERT</span>
            </p>
          </div>
        </div>
        <div className="h-screen w-full col-start-4 col-span-2 row-span-2 grid grid-rows-8 grid-cols-3">
          <p className="feature-p-1 opacity-0 row-start-2 row-span-1 col-span-3 text-[32px] font-extralight font-mono">
            <span className="tracking-widest">Udvid </span> din rækkevidde. Tal
            det sprog dine nuværende og
            <span className="font-normal"> fremtidige </span>kunder taler.
          </p>
          <p className="text-black row-start-4 col-span-1 col-start-3 text-3xl font-thin italic font-mono">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            suscipit velit ut velit vestibulum, nec ullamcorper lorem ultrices.
            Etiam sit amet convallis ligula.
          </p>
        </div>
      </div>
    </section>
  );
}
