"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import DrawSVGPlugin from "gsap/DrawSVGPlugin";
import { useRef } from "react";
import SVGFlower from "../assets/flower-svg";
import { TextSplitter } from "../ui/textSplitter/TextSplitter";

gsap.registerPlugin(DrawSVGPlugin, useGSAP);

export default function Index() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
      });

      tl.from(".flower *", {
        duration: 1.5,
        drawSVG: 0,
      });
    },
    { scope: containerRef }
  );

  return (
    <>
      <section className="frames-background h-svh pt-20 flex-1 flex flex-col overflow-hidden">
        <div className="frame-1 flex flex-1 flex-col p-6 justify-center">
          <h1 className="font-black tracking-tighter uppercase select-none">
            <span className="block text-5xl sm:text-7xl lg:text-[140px] 2xl:text-[190px] leading-none ml-[-0.045em]">
              BYG VIDERE,
            </span>
            <span className="block text-7xl sm:text-8xl lg:text-[150px] 2xl:text-[350px] leading-[0.8] ml-[-0.045em]">
              BYG NYT.
            </span>
          </h1>
        </div>
      </section>

      <section className="h-svh bg-secondary overflow-x-clip grid md:grid-cols-12 md:grid-rows-6 overflow-hidden">
        <div className="hidden md:flex row-start-1 col-start-2">
          <TextSplitter
            text="SALEH"
            className="text-9xl leading-28 font-black text-center"
            charDisplayStyle="block"
          />
          <TextSplitter
            text="REUMERT"
            className="text-primary text-9xl leading-28 font-black text-center"
            charDisplayStyle="block"
          />
        </div>

        <p className="px-8 md:px-0 col-start-1 md:col-start-6 row-start-2 col-span-12 md:col-span-5 text-3xl font-mono font-extralight">
          Udvid din rækkevidde.Tal det sprog dine nuværende og fremtidige kunder
          taler.
        </p>
        <div className="col-start-8 row-start-3 col-span-2 row-span-6 max-w-3xs mx-auto hidden lg:block">
          <p className="text-3xl font-mono font-thin text-black italic text-start">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            suscipit velit ut velit vestibulum, nec ullamcorper lorem ultrices.
            Etiam sit amet convallis ligula.
          </p>
        </div>
      </section>

      <section className="lg:h-svh bg-accent grid 2xl:grid-cols-12 2xl:grid-rows-12">
        <div
          ref={containerRef}
          className="hidden 2xl:block row-start-2 col-start-2"
        >
          <SVGFlower />
        </div>
        <div className="2xl:col-start-7 col-span-full 2xl:col-span-5 row-start-3 row-span-2">
          <p className="px-8 2xl:px-0 py-8 text-3xl mx-auto font-mono 2xl:font-extralight text-black italic font-black">
            Din nuværende hjemmeside er langsom, forældet og svær at opdatere.
          </p>
        </div>
        <div className="2xl:col-start-5 col-start-1 row-start-6 col-span-full 2xl:col-span-5 row-span-2">
          <p className="px-8 2xl:px-0 py-8 text-3xl mx-auto font-mono 2xl:font-extralight text-black italic font-black">
            Vi moderniserer den uden at miste det, der allerede virker.
          </p>
        </div>
      </section>
    </>
  );
}
