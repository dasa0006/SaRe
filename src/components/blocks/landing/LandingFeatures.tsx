import BloomingFlowerCustomSVG from "../../assets/blooming-flower-custom";
import GrayCloudSVG from "../../assets/cloud-svgrepo-com";
import WiltedFlowerSVG from "../../assets/flower-green-yellow-svgrepo-com";
import RainyCloudSVG from "../../assets/rain-alt-svgrepo-com";

type LandingFeaturesProps = {
  /**
   * The pre-animation layer (clouds + wilted flower) only exists at >= 1280px.
   * Below that it is not rendered at all, so there is nothing to paint or
   * animate; `useLandingTimelines` receives the same flag and skips the
   * timeline beats that target it.
   */
  showPreAnimationLayer: boolean;
};

/**
 * The bloom sequence. Layer order matters: the pre-animation layer (clouds +
 * wilted flower) is what `useLandingTimelines` hides before the flower draws,
 * so `features-frame-1-pre-animation` / `-post-animation` classes are load-bearing.
 */
export default function LandingFeatures({
  showPreAnimationLayer,
}: LandingFeaturesProps) {
  return (
    <section className="features min-h-screen bg-primary">
      <div className="features-frame-1 h-screen bg-accent grid xl:grid-cols-12 xl:grid-rows-12">
        {showPreAnimationLayer && (
          <>
            <RainyCloudSVG className="features-frame-1-pre-animation cloud row-start-3 col-start-4" />
            <GrayCloudSVG className="features-frame-1-pre-animation cloud row-start-6 col-start-4" />
            <WiltedFlowerSVG className="features-frame-1-pre-animation flower row-start-8 col-start-4" />
            <BloomingFlowerCustomSVG className="features-frame-1-post-animation blooming-flower col-start-2" />
          </>
        )}

        <p className="features-frame-1-post-animation p xl:row-start-3 xl:col-start-8 xl:col-span-4 font-light font-mono text-[#192D30] text-[32px]">
          Din nuværende hjemmeside er langsom, forældet og svær at opdatere.
        </p>
        <p className="features-frame-1-post-animation p xl:row-start-6 xl:col-start-6 xl:col-span-4 font-light font-mono text-[#192D30] text-[32px]">
          Vi moderniserer den uden at miste det, der allerede virker.
        </p>
      </div>
    </section>
  );
}
