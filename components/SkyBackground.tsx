import CloudShape from "./CloudShape";

/**
 * The hero's sky: sits behind the hero content (absolute, -z-10), never
 * under text. Clouds keep to the top corners and the bottom edge, where the
 * hero has extra padding for them. Back clouds drift slowly; front clouds
 * stay still. Night mode adds stars. Reduced motion stops all movement
 * (global rule in globals.css). At most 5 clouds on desktop, 3 on phones.
 */
export default function SkyBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="sky-stars absolute inset-0" />

      {/* top corners */}
      <div className="cloud-drift absolute -right-8 top-2 w-40 opacity-90 lg:-right-10 lg:top-14 lg:w-72">
        <CloudShape variant="puff" layer="back" className="block w-full" />
      </div>
      <div className="cloud-drift-slow absolute left-[38%] top-5 hidden w-40 opacity-80 lg:block">
        <CloudShape variant="wisp" layer="back" className="block w-full" />
      </div>

      {/* bottom edge: clouds sit on the hero's lower edge */}
      <CloudShape variant="bank" layer="front" className="absolute -bottom-1 -left-16 w-60 lg:w-80" />
      <div className="cloud-drift-slow absolute -bottom-1 left-[44%] hidden w-44 lg:block">
        <CloudShape variant="puff" layer="back" className="block w-full" />
      </div>
      <CloudShape variant="bank" layer="front" className="absolute -bottom-1 -right-20 w-56 lg:w-72" />
    </div>
  );
}
