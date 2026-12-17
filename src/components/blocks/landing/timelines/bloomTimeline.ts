import gsap from "gsap";

/**
 * The bloom sequence: the pre-animation layer is hidden, the flower draws itself
 * in, colours fade in, the frame shifts to solid accent and the copy settles.
 *
 * `isDesktop` gates the fade-out of the pre-animation layer, which is not
 * rendered below 1280px. The flower is pinned to position 1 in both cases so the
 * later absolute timings (2.5, 3.5) keep their meaning.
 */
export function buildBloomTimeline() {
  const bloomTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".features",
      start: "top 20%",
      end: "bottom bottom",
    },
  });

  bloomTl.to(".features-frame-1-pre-animation", {
    display: "none",
    opacity: 0,
    ease: "back.inOut",
    duration: 1,
  });

  bloomTl
    .fromTo(
      ".blooming-flower path,.blooming-flower circle,.blooming-flower rect", // Fjern 'g' herfra for at undgå visuelle fejl i farve-fading
      { drawSVG: "0%", fillOpacity: 0 }, // Start med gennemsigtigt fyld (bevarer de originale farver nedenunder)
      {
        drawSVG: "100%",
        duration: 2.5,
        ease: "power1.inOut",
      },
      1
    )
    .to(".blooming-flower path,.blooming-flower circle,.blooming-flower rect", {
      fillOpacity: 1, // Fader farverne blødt ind
      duration: 1.0, // Varighed på farve-fade (juster efter ønske)
      ease: "power1.out",
      stagger: 0.1,
    })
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

  return bloomTl;
}
