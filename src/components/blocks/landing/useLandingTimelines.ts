"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin, MotionPathPlugin, ScrollTrigger } from "gsap/all";

import { buildBloomTimeline } from "./timelines/bloomTimeline";
import { buildCloudDriftTimeline } from "./timelines/cloudDriftTimeline";
import { buildHeroIntroTimeline } from "./timelines/heroIntroTimeline";
import { buildHeroScrollTimeline } from "./timelines/heroScrollTimeline";

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin, DrawSVGPlugin);

/**
 * Owns every timeline that drives the landing page; each one is built in
 * `./timelines` and this hook only sequences them.
 *
 * Selectors are intentionally kept as plain CSS strings: the markup they target
 * lives in `LandingHero` and `LandingFeatures`, so renaming a class in either
 * component breaks the choreography silently. Keep the two in sync.
 *
 * `isDesktop` mirrors the flag that decides whether `LandingFeatures` renders
 * the pre-animation layer at all (see the note there). It is a dependency so
 * crossing the 1280px breakpoint rebuilds the timelines against the current
 * DOM instead of leaving tweens pointed at unmounted nodes.
 */
export function useLandingTimelines(isDesktop: boolean) {
  useGSAP(
    () => {
      buildHeroIntroTimeline();

      buildHeroScrollTimeline();
      // The pre-animation layer only exists at >= 1280px.
      if (isDesktop) {
        buildCloudDriftTimeline();
        buildBloomTimeline();
      }
    },
    { dependencies: [isDesktop], revertOnUpdate: true }
  );
}
