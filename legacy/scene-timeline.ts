import gsap from "gsap";

/**
 * "A day in the shop" as one timeline, 100 units long, so positions read as
 * scroll percentages. Only transform and opacity are animated, in real CSS 3D.
 * Used by the scroll scene (scrubbed) and by the still frames (fixed progress).
 */
export function artTimeline(art: Element) {
  const q = gsap.utils.selector(art);
  const board = q(".board")[0] as HTMLElement;
  // 1 design px in real px. Measured once per build or refresh, not once per element.
  let cache = 0;
  let stamp = -1;
  const u = () => {
    const now = performance.now();
    if (now - stamp > 100) { cache = parseFloat(getComputedStyle(board).fontSize) || 1; stamp = now; }
    return cache;
  };
  const px = (n: number) => () => n * u();

  const cam = q(".cam");
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });

  // The sun crosses the sky all day, then the moon takes over
  tl.fromTo(q(".sun"), { x: 0 }, { x: px(470), duration: 74, ease: "none" }, 4);
  tl.fromTo(q(".sun"), { y: 0 }, { y: px(-150), duration: 36, ease: "sine.out" }, 4);
  tl.to(q(".sun"), { y: px(40), duration: 36, ease: "sine.in" }, 40);
  tl.to(q(".sun"), { opacity: 0, duration: 6, ease: "none" }, 72);
  tl.to(q(".sky-day"), { opacity: 1, duration: 10, ease: "none" }, 12);
  tl.to(q(".sky-dusk"), { opacity: 1, duration: 12, ease: "none" }, 58);
  tl.to(q(".sky-night"), { opacity: 1, duration: 10, ease: "none" }, 78);
  tl.fromTo(q(".moon"), { opacity: 0, y: px(60) }, { opacity: 1, y: 0, duration: 10 }, 82);

  // 8-20 Sunrise: the shutter rolls up and the lights come on
  tl.to(q(".shutter"), { scaleY: 0.07, duration: 10, ease: "power2.inOut" }, 9);
  tl.to(q(".dim"), { opacity: 0, duration: 8 }, 12);
  tl.to(q("[data-closed]"), { opacity: 0, duration: 2 }, 15);
  tl.to(q("[data-open]"), { opacity: 1, duration: 2 }, 16);
  tl.to(cam, { rotationZ: 22, scale: 1.08, duration: 12 }, 9);

  // 20-40 Morning: orders arrive on one screen
  const nums = q("[data-n]");
  q(".order").forEach((o, i) => {
    const t = 22 + i * 5;
    tl.fromTo(o, { opacity: 0, x: px(300), y: px(190), z: px(260), scale: 1.5 }, { opacity: 1, x: px(150), y: px(100), z: px(200), scale: 1.25, duration: 2.5, ease: "power1.out" }, t);
    tl.to(o, { x: 0, y: 0, z: px(100), scale: 0.3, duration: 3, ease: "power2.in" }, t + 2.5);
    tl.to(o, { opacity: 0, duration: 0.6 }, t + 5);
    tl.to(nums[i], { opacity: 0, y: px(-8), duration: 0.8 }, t + 5);
    tl.fromTo(nums[i + 1], { opacity: 0, y: px(8) }, { opacity: 1, y: 0, duration: 0.8 }, t + 5);
  });
  tl.to(q("[data-row]"), { opacity: 1, duration: 2 }, 38);
  tl.to(cam, { rotationZ: 30, rotationX: 56, duration: 16, ease: "sine.inOut" }, 22);

  // 40-60 Noon: the shelves count themselves as goods are packed
  const picks = q(".pick");
  const parcels = q(".parcel");
  tl.to(cam, { rotationZ: 12, rotationX: 50, scale: 1.1, y: px(30), duration: 14, ease: "sine.inOut" }, 39);
  picks.forEach((p, i) => {
    const t = 43 + i * 4;
    tl.to(p, { z: px(60), y: px(-10), duration: 2, ease: "power2.out" }, t);
    tl.to(p, { z: px(200), y: px(60), opacity: 0, scale: 0.6, duration: 2.5, ease: "power1.in" }, t + 2);
    tl.fromTo(parcels[i], { opacity: 0, scale: 0.4, z: px(90) }, { opacity: 1, scale: 1, z: 0, duration: 3, ease: "bounce.out" }, t + 3.5);
  });
  q(".shelf").forEach((s, i) => {
    const t = 45.5 + i * 4;
    tl.to(s.querySelector("[data-a]"), { opacity: 0, y: px(-8), duration: 1 }, t);
    tl.fromTo(s.querySelector("[data-b]"), { opacity: 0, y: px(8) }, { opacity: 1, y: 0, duration: 1 }, t);
  });
  tl.fromTo(q("[data-low]"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 2, ease: "back.out(3)" }, 55.5);

  // 60-80 Evening: every sale writes its own bill, and the parcels go out
  tl.to(cam, { rotationZ: 30, rotationX: 54, scale: 1.1, y: px(-10), x: px(-30), duration: 14, ease: "sine.inOut" }, 59);
  q(".bill").forEach((b, i) => {
    const t = 63 + i * 4;
    tl.fromTo(b, { opacity: 0, z: px(40) }, { opacity: 1, z: px(92 + i * 5), duration: 3, ease: "power2.out" }, t);
    tl.fromTo(b.querySelector("[data-paid]"), { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power3.in" }, t + 2.6);
    tl.to(parcels[i], { x: px(160), y: px(200), opacity: 0, duration: 5, ease: "power1.in" }, t + 1);
  });

  // 80-100 Night: the shutter comes down and shows the day's total
  tl.to(cam, { rotationZ: 8, rotationX: 63, scale: 0.98, x: 0, y: px(-30), duration: 13, ease: "power1.inOut" }, 79);
  tl.to(q(".shutter"), { scaleY: 1, duration: 8, ease: "power2.inOut" }, 82);
  tl.to(q(".dim"), { opacity: 0.55, duration: 8 }, 82);
  tl.to(q("[data-open]"), { opacity: 0, duration: 2 }, 84);
  tl.to(q("[data-closed]"), { opacity: 1, duration: 2 }, 85);
  tl.fromTo(q(".sum"), { opacity: 0 }, { opacity: 1, duration: 4 }, 90);
  tl.to({}, { duration: 0.01 }, 99.99); // pad to exactly 100
  return tl;
}
