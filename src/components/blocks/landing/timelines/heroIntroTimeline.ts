import gsap from "gsap";

/**
 * The landing intro: the hero is revealed, the header scales down out of 3x and
 * the eyebrow plus CTA follow. Plays once on mount, before any scrolling.
 */
export function buildHeroIntroTimeline() {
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

  return introTl;
}
