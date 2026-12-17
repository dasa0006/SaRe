import gsap from "gsap";

/**
 * The scrubbed hero sequence: the logo splits and flies apart, the header words
 * travel down their own motion paths, the logo crossfades into the site name and
 * the header chrome appears, with the hero background shifting to the accent.
 */
export function buildHeroScrollTimeline() {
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
      motionPath: (i: number, target: unknown, targets: unknown[]) => {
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

  return scrollTl;
}
