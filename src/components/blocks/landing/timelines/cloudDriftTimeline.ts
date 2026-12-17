import gsap from "gsap";

/**
 * The cloud drift stays on its own un-scrubbed timeline: it loops forever and
 * has no place in a scrub. Its opacity fade does NOT live here — that is
 * sequenced inside `bloomTimeline`, which is what guarantees the flower cannot
 * appear until these layers are gone.
 *
 * Only meaningful when `LandingFeatures` renders the pre-animation layer, i.e.
 * at >= 1280px.
 */
export function buildCloudDriftTimeline() {
  const driftTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".features",
      start: "top 80%",
      end: "bottom bottom",
    },
  });

  driftTl.to(".features-frame-1-pre-animation.cloud", {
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

  return driftTl;
}
