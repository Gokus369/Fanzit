import type { CSSProperties, ReactNode } from "react";

/**
 * "A day in the shop": a small 3D shop built from real layered elements in CSS 3D
 * (no video, no images). Sizes are in em and 1em = 1 design pixel of the 600 x 600
 * board, so the whole scene scales with its container and text stays sharp.
 *
 * World axes: x runs left to right, y from the back wall to the shop front,
 * z is height. The .cam layer is the camera.
 */

const em = (n: number) => `${n}em`;

/** A flat panel standing upright on the floor line y, facing the shop front. */
function Up({ x, y, w, h, z = 0, className = "", children, style }: { x: number; y: number; w: number; h: number; z?: number; className?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className="pos" style={{ left: em(x), top: em(y), transform: z ? `translateZ(${z}em)` : undefined }}>
      <div className={`up ${className}`} style={{ width: em(w), height: em(h), top: em(-h), ...style }}>{children}</div>
    </div>
  );
}

/** A box sitting at (x, y), w wide, d deep, h tall, raised z off the floor. */
function Box({ x, y, w, d, h, z = 0, top, front, side, className = "", children }: { x: number; y: number; w: number; d: number; h: number; z?: number; top: string; front: string; side: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`pos box ${className}`} style={{ left: em(x), top: em(y), transform: z ? `translateZ(${z}em)` : undefined }}>
      <div className="face" style={{ width: em(w), height: em(d), background: top, transform: `translateZ(${h}em)` }}>{children}</div>
      <div className="up" style={{ left: 0, width: em(w), height: em(h), top: em(d - h), background: front }} />
      <div className="pos" style={{ left: em(w), top: em(d), transform: "rotateZ(-90deg)" }}>
        <div className="up" style={{ width: em(d), height: em(h), top: em(-h), background: side }} />
      </div>
      <div className="pos" style={{ left: 0, top: 0, transform: "rotateZ(90deg)" }}>
        <div className="up" style={{ width: em(d), height: em(h), top: em(-h), background: side }} />
      </div>
    </div>
  );
}

const SHELVES = [
  { name: "Rice 5 kg", from: "14", to: "13", colour: "#f5a300" },
  { name: "Tea 250 g", from: "32", to: "31", colour: "#2f7d57" },
  { name: "Soap", from: "10", to: "9", colour: "#e86a33" },
];

export default function SceneArt({ className = "" }: { className?: string }) {
  return (
    <div className={`art ${className}`} aria-hidden="true">
      {/* The sky: four layers that cross-fade through the day */}
      <div className="sky sky-dawn" />
      <div className="sky sky-day" />
      <div className="sky sky-dusk" />
      <div className="sky sky-night" />

      <div className="board-wrap">
        <div className="board">
          <div className="sun" />
          <div className="moon" />
          <div className="cam">
            <div className="world">
              <div className="face floor"><div className="dim" /></div>

              {/* Back wall with the stock shelves */}
              <Up x={0} y={0} w={400} h={220} className="wall wall-b">
                {SHELVES.map((s, r) => (
                  <div className="shelf" key={s.name} style={{ top: em(28 + r * 62) }}>
                    {Array.from({ length: 7 }, (_, i) => (
                      <i key={i} className={i === 6 ? "prod pick" : "prod"} style={{ background: i % 3 === 1 ? "#fbf3df" : s.colour, height: em(i % 2 ? 34 : 42) }} />
                    ))}
                    <span className="count" style={{ fontSize: em(12) }}>
                      {s.name}
                      <b className="swap"><i data-a>{s.from}</i><i data-b>{s.to}</i></b>
                      {r === 2 && <em className="low" data-low>Low</em>}
                    </span>
                  </div>
                ))}
                <div className="dim" />
              </Up>

              {/* Left wall with the open/closed board */}
              <div className="pos" style={{ left: 0, top: em(300), transform: "rotateZ(-90deg)" }}>
                <div className="up wall wall-l" style={{ width: em(300), height: em(220), top: em(-220) }}>
                  <div className="board-sign" style={{ fontSize: em(22) }}>
                    <span data-closed>Closed</span>
                    <span data-open>Open</span>
                  </div>
                  <div className="dim" />
                </div>
              </div>

              {/* Counter, order screen and bill printer */}
              <Box x={70} y={170} w={240} d={64} h={70} top="#1f6b4c" front="#0f3d2e" side="#0a2a20" />
              <Up x={96} y={214} w={92} h={64} z={70} className="tablet">
                <div className="txt" style={{ fontSize: em(10) }}>
                  <span>Orders today</span>
                  <b className="swap big"><i data-n="0">0</i><i data-n="1">1</i><i data-n="2">2</i><i data-n="3">3</i></b>
                  <small data-row>Order 214, Rice 5 kg</small>
                </div>
              </Up>
              <Box x={236} y={184} w={52} d={36} h={20} z={70} top="#f3e7cc" front="#d9c79c" side="#c4b083" />
              {[0, 1, 2].map((i) => (
                <div className="pos bill" key={i} style={{ left: em(238 + i * 2), top: em(204 + i * 9), transform: "translateZ(90em)" }}>
                  <div className="up slip" style={{ width: em(50), height: em(72), top: em(-72) }}>
                    <div className="txt" style={{ fontSize: em(10) }}>
                      <b>Bill {212 + i}</b>
                      <span>{["₹450", "₹95", "₹260"][i]}</span>
                      <em data-paid>Paid</em>
                    </div>
                  </div>
                </div>
              ))}

              {/* Packed orders waiting at the front */}
              {[0, 1, 2].map((i) => (
                <Box key={i} className="parcel" x={322 + (i % 2) * 34} y={214 + i * 22 - (i % 2) * 34} w={28} d={28} h={24} top="#e3b877" front="#c99a56" side="#b08445" />
              ))}

              {/* Orders flying in from outside */}
              {[212, 213, 214].map((n, i) => (
                <div className="pos order" key={n} style={{ left: em(142), top: em(214), transform: "translateZ(100em)" }}>
                  <div className="up ticket" style={{ width: em(96), height: em(40), top: em(-40), left: em(-48) }}>
                    <div className="txt" style={{ fontSize: em(10) }}>
                      <b>Order {n}</b>
                      <span>{["3 items", "Tea 250 g", "Rice 5 kg"][i]}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* The shutter, with the day's total on it at night */}
              <Up x={0} y={300} w={400} h={220} className="shutter-frame">
                <div className="shutter">
                  <div className="txt sum" style={{ fontSize: em(15) }}>
                    <span>Today</span>
                    <b>₹805</b>
                    <span>3 orders, 3 bills, 1 item low</span>
                    <small>Sample data</small>
                  </div>
                </div>
              </Up>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
