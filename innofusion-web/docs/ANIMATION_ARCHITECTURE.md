# Motion and rendering

## Opening and loading

Hero.tsx renders the mist, ten bats, skip control, readiness seal, poster and film. The hero controller prepares seven groups. These cover the landscape, film readiness or fallback, two local fonts, sky, mist and title. The number reports settled groups including fallback handling. It is not a byte counter. On timeout the loader can leave with a partial value. The eight-second preparation deadline is separate from the ten-second playback watchdog. Escape and Skip intro work from the loader onward. Reduced motion, deep links, data saving and repeat visits in the same tab bypass the automatic entrance. The player targets 3.45 seconds of movie time after the bat exit begins. The original movie stays intact. When the film clears, data-settled starts the title reveal. Scroll progress controls its position and eventual exit. The camera, artwork and film share a transform through the dissolve.

The adaptive selector checks the portrait crop first. Other screens use HD or, above 2,050 effective pixels on capable devices, UHD. Video additionally checks decoder capability. No runtime tier selects an 8K asset. Reduced motion and data saving use the intact poster. The 8K originals and earlier sequences remain available offline.

## Sticky stages

Native scroll drives GSAP ScrollTrigger. No wheel interception or page-wide smoothing is needed. The first camera move eases discrete inputs for 120 ms. Later movement and long jumps seek directly. CSS stage lengths and anchor offsets share the values from journey.ts. The desktop hero travels 315 units at 0.82svh per unit. The Hall travels 725 at 0.30svh per unit, with smaller-screen adjustments and minimum pixel steps. Accounting for their one-viewport overlap, Tracks starts at 575.8svh on a 1440 × 900 screen. The About anchor targets the readable spread.

The final 80 exterior units drive the valley caption, mist, dark pass and incoming architecture. The pass reaches full opacity at 70% of that span. The exterior recedes behind it by 74%, when the interior starts appearing. The underlying artwork never overlaps visibly. The physical Hall takes over the matched view when its scroll position becomes positive. Its book and text follow separate cues. Exiting the Hall keeps the architecture under the transitional caption. Reduced motion removes pin travel and exposes readable content immediately.

## Book

The original 240 WebP positions are preserved. A ResizeObserver measures article overflow on reflow. Only the text moves through that distance. The book has a separate space, and narrow screens get additional reading travel. Reduced motion uses natural document flow. An intersection observer starts individual requests near the Hall. The renderer keeps a rolling target window of eight frames, four on compact devices and one in data-saving mode. In-flight work is limited to three or two requests. The displayed image and temporary decodes can exist outside the target window. The closest available frame in the direction of travel covers rapid seeks. A missing target falls back to the static spread and readable copy. The legacy scroll.bin is retained outside the playback path.

## Tracks and other chapters

One lazy React Three Fiber scene serves six directly selectable disciplines. It mounts near the viewport, uses a capped device pixel ratio, and suspends the frame loop when hidden or outside the viewport. Changing the selection replaces the keyed model while retaining the canvas. Fiber owns declarative resources. The balanced tier uses cheaper glass and omits decorative motes. Low power uses the illustration. Selection replays a small camera move in the existing canvas. The original clipped illustrations are displayed until the canvas is ready, on failure and during context loss. Reduced motion and data-saving mode skip WebGL. The surrounding controls and modal remain HTML.

Motion.tsx samples the SVG path at setup. The tracer follows scroll independently of configured milestone status. The gold status stroke is capped by activeId. A null ID keeps milestones upcoming and an empty array displays the observatory notice. Treasure lids use the existing SVG hinge transforms. The map uses one variable for both rollers and the paper clip. Its venue anchor targets the open pose. Short landscape and reduced-motion layouts expose the full map without a pin.

Navigation caches section offsets on refresh and resize. The mobile menu and detail overlays use native dialogs. Normal-motion pointer tracking is restricted to supported fine pointers. Media contexts, observers, event subscriptions, frame callbacks and triggers are released on teardown.
