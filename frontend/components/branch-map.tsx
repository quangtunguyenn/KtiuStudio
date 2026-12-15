import { VN_PATH, VN_PTS } from "@/lib/vn-path";
import { SITE } from "@/lib/content";

const LOGO = "/KTIU-favicon/favicon/favicon.svg";

/** Chấm quần đảo: mảng điểm nhỏ quanh tâm */
function Islands({ x, y, dots }: { x: number; y: number; dots: [number, number][] }) {
  return <g className="ab-isl">{dots.map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={2.2} />)}</g>;
}

function Pin({ x, y, name, sub, side }: { x: number; y: number; name: string; sub: string; side: "l" | "r" }) {
  const R = 17;
  const hx = x, hy = y - R * 2 - 3;
  const tx = side === "r" ? hx + R + 8 : hx - R - 8;
  const anchor = side === "r" ? "start" : "end";
  return (
    <g className="ab-pin">
      <path d={`M${x} ${y} L${hx - 11} ${hy + 12} L${hx + 11} ${hy + 12} Z`} fill="#fff" />
      <circle cx={hx} cy={hy} r={R} fill="#fff" />
      <image href={LOGO} x={hx - R + 1} y={hy - R + 1} width={(R - 1) * 2} height={(R - 1) * 2} />
      <text x={tx} y={hy - 2} textAnchor={anchor} className="ab-pin-name">{name}</text>
      <text x={tx} y={hy + 15} textAnchor={anchor} className="ab-pin-sub">{sub}</text>
    </g>
  );
}

export function BranchMap() {
  const [b1, b2] = SITE.branches;
  const { hcm, ct, hs, ts, cd } = VN_PTS;
  return (
    <svg className="ab-map" viewBox="30 30 515 790" role="img" aria-label="Bản đồ chi nhánh Ktiu Studio: TP. Hồ Chí Minh và Cần Thơ">
      <path d={VN_PATH} className="ab-land" />
      <Islands x={hs[0]} y={hs[1]} dots={[[0, 0], [8, -4], [14, 5], [-7, 6], [4, 10], [20, -2]]} />
      <text x={hs[0] + 4} y={hs[1] - 22} textAnchor="middle" className="ab-geo">Hoàng Sa</text>
      <Islands x={ts[0]} y={ts[1]} dots={[[0, 0], [10, 6], [20, -2], [30, 8], [14, 16], [34, 20], [-8, 14], [24, 28], [6, 26]]} />
      <text x={ts[0] + 12} y={ts[1] - 18} textAnchor="middle" className="ab-geo">Trường Sa</text>
      <Islands x={cd[0]} y={cd[1]} dots={[[0, 0], [6, 3], [-5, 4]]} />
      <text x={cd[0]} y={cd[1] + 22} textAnchor="middle" className="ab-geo">Côn Đảo</text>
      <Pin x={hcm[0]} y={hcm[1]} side="r" name={b1.name} sub="Hồ Văn Huê, Phú Nhuận" />
      <Pin x={ct[0]} y={ct[1]} side="l" name={b2.name} sub="Đường 3/2, Ninh Kiều" />
    </svg>
  );
}
