"use client";

import { SERVICES } from "@/lib/config/routes";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin, MotionPathPlugin, ScrollTrigger } from "gsap/all";
import BloomingFlowerCustomSVG from "../assets/blooming-flower-custom";
import GrayCloudSVG from "../assets/cloud-svgrepo-com";
import WiltedFlowerSVG from "../assets/flower-green-yellow-svgrepo-com";
import RainyCloudSVG from "../assets/rain-alt-svgrepo-com";
import { LinkButton } from "../ui/link-button/LinkButton";
import { TextSplitter } from "../ui/textSplitter/TextSplitter";

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin, DrawSVGPlugin);

export default function Index() {
  useGSAP(() => {
    const introTl = gsap.timeline();

    introTl
      .set(".hero", { opacity: 1 })
      .from(".hero-header", {
        scale: 3,
        opacity: 0,
        ease: "power4.in",
        delay: 0.3,
        stagger: 1,
      })
      .from(
        ".hero-eyebrow",
        {
          opacity: 0,
          y: -30,
        },
        "+=.3"
      )
      .from(".hero-cta", {
        opacity: 0,
        y: 10,
      });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    scrollTl
      .to(".bottom-logo .split-char", {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 20, y: 50 },
            { x: 30, y: 80 },
            { x: 150, y: 500 },
          ],
          type: "cubic",
        },
        fontSize: "128px",
        lineHeight: "96px",
        fontStyle: "normal",
      })

      .to(".hero-header-word .split-char", {
        duration: 1.75,
        motionPath: (i, target, targets) => {
          const invertedIndex = targets.length - 1 - i;
          const incrementedX = 75 + invertedIndex * 35;

          // Return the dynamic SVG path string
          return `M15 5 L${incrementedX} 5 L${incrementedX} 950`;
        },
        stagger: {
          each: 0.02,
          from: "end",
        },
      })

      .to(".hero-header-word", { opacity: 0 })
      .to(".feature-p-1", { opacity: 1 })
      .to(".bottom-logo", { opacity: 0 })
      .to(".logo-to-name", {
        opacity: 1,
        // ease: "power4.in",
        duration: 1.5,
      })
      .to(".site-header-left", {
        opacity: 1,
      })
      // Positioned early on purpose: as the last beat of the timeline the
      // paragraph had already scrolled past the top of the viewport before it
      // became visible, so the copy never appeared to fade in.
      .fromTo(
        ".hero",
        { backgroundColor: "#3273c7" },
        { backgroundColor: "#b5a55c", overwrite: "auto" },
        1
      );

    // The cloud drift stays on its own un-scrubbed timeline: it loops forever
    // and has no place in a scrub. Its opacity fade does NOT live here — that
    // is sequenced inside `featuresTl` below, which is what guarantees the
    // flower cannot appear until these layers are gone.
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".features",
          start: "top 80%",
          end: "bottom bottom",
          // markers: true,
        },
      })
      .to(".features-frame-1-pre-animation.cloud", {
        duration: 2.5,
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 20, y: 10 },
            { x: 30, y: 30 },
            { x: 50, y: 0 },
          ],
          type: "cubic",
        },
        stagger: 0.13,
        repeat: -1,
        yoyo: true,
      });

    const bloomTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".features",
        start: "top 20%",
        end: "bottom bottom",
        // scrub: 1,
        // markers: true,
      },
    });

    bloomTl
      .to(".features-frame-1-pre-animation", {
        display: "none",
        opacity: 0,
        ease: "back.inOut",
        duration: 1,
      })
      .fromTo(
        ".blooming-flower path,.blooming-flower circle,.blooming-flower rect", // Fjern 'g' herfra for at undgå visuelle fejl i farve-fading
        { drawSVG: "0%", fillOpacity: 0 }, // Start med gennemsigtigt fyld (bevarer de originale farver nedenunder)
        {
          drawSVG: "100%",
          duration: 2.5,
          ease: "power1.inOut",
        }
      )
      .to(
        ".blooming-flower path,.blooming-flower circle,.blooming-flower rect",
        {
          fillOpacity: 1, // Fader farverne blødt ind
          duration: 1.0, // Varighed på farve-fade (juster efter ønske)
          ease: "power1.out",
          stagger: 0.1,
        }
      )
      .fromTo(
        ".features-frame-1",
        { backgroundColor: "rgba(184, 136, 97, 0.47)" },
        { backgroundColor: "#b88861" },
        2.5
      )
      .to(
        ".features-frame-1-post-animation.p",
        {
          color: "black",
          letterSpacing: "8%",
          fontWeight: "150",
          fontStyle: "italic",
          ease: "power1.in",
          duration: 1.2,
          stagger: 1.35,
        },
        3.5
      );
  });

  return (
    <main className="bg-primary min-h-screen text-white">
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
              <span className="tracking-widest">Udvid </span> din rækkevidde.
              Tal det sprog dine nuværende og
              <span className="font-normal"> fremtidige </span>kunder taler.
            </p>
            <p className="text-black row-start-4 col-span-1 col-start-3 text-3xl font-thin italic font-mono">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse suscipit velit ut velit vestibulum, nec ullamcorper
              lorem ultrices. Etiam sit amet convallis ligula.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features min-h-screen bg-primary">
        <div className="features-frame-1 h-screen bg-accent grid grid-cols-12 grid-rows-12">
          <RainyCloudSVG className="features-frame-1-pre-animation cloud row-start-3 col-start-4" />
          <GrayCloudSVG className="features-frame-1-pre-animation cloud row-start-6 col-start-4" />
          <WiltedFlowerSVG className="features-frame-1-pre-animation flower row-start-8 col-start-4" />
          <BloomingFlowerCustomSVG className="features-frame-1-post-animation blooming-flower col-start-2" />
          <p className="features-frame-1-post-animation p row-start-3 col-start-8 col-span-4 font-light font-mono text-[#192D30] text-[32px]">
            Din nuværende hjemmeside er langsom, forældet og svær at opdatere.
          </p>
          <p className="features-frame-1-post-animation p row-start-6 col-start-6 col-span-4 font-light font-mono text-[#192D30] text-[32px]">
            Vi moderniserer den uden at miste det, der allerede virker.
          </p>
        </div>
      </section>
    </main>
  );
}
