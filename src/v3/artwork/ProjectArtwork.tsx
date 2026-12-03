type Props = { kind: string; label: string };

function Volumes() {
  const project = (x: number, y: number, z: number) => [200 + (x - z) * 34, 220 + (x + z) * 14 - y * 40];
  const points = (...p: number[][]) => p.map((v) => project(v[0], v[1], v[2]).join(",")).join(" ");
  const cubes = [[-2, 0, 0], [-1, 0, 1], [0, 0, 0], [1, 0, -1], [0, 1, 0], [1, 1, 1], [0, 2, 1], [-1, 2, 0], [1, 3, 0]];
  return <>
    <g stroke="#6e6252" strokeWidth="0.6" opacity="0.35">{Array.from({ length: 13 }, (_, i) => {
      const n = i - 6;
      return <g key={i}><polyline points={points([n, 0, -5], [n, 0, 5])} /><polyline points={points([-5, 0, n], [5, 0, n])} /><polyline points={points([n, 0, -2], [n, 5, -2])} /><polyline points={points([-5, i * 0.45, -2], [5, i * 0.45, -2])} /></g>;
    })}</g>
    {cubes.map(([x, y, z], i) => <g key={i} stroke="#7c6c56" strokeWidth="0.6">
      <polygon points={points([x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1])} fill={i % 3 === 0 ? "#ff731c" : "#f3e8d8"} fillOpacity="0.9" />
      <polygon points={points([x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1])} fill={i % 3 === 0 ? "#f75a00" : i % 3 === 1 ? "#37342e" : "#e5d8c2"} fillOpacity="0.92" />
      <polygon points={points([x + 1, y, z], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z])} fill={i % 3 === 0 ? "#df4800" : "#c8bda9"} fillOpacity="0.8" />
    </g>)}
    <g fill="none" stroke="#514b40" strokeWidth="0.65" opacity="0.55">{[-2, 0, 2].map((n) => <polyline key={n} points={points([n, 0, 2], [n, 4, 2], [n + 2, 4, 2], [n + 2, 0, 2])} />)}</g>
  </>;
}

function Ribbons() {
  return <><path d="M -30 250 C 100 140 220 280 230 150 C 245 40 350 100 450 -30 L 450 330 L -30 330 Z" fill="#ed5e0b" />
    {Array.from({ length: 52 }, (_, i) => <path key={i} d={`M ${-85 + i * 11} -20 C ${270 + i * 4} ${75 + i * 2} ${-100 + i * 5} ${160 + i * 3} ${75 + i * 8} 340`} fill="none" stroke={i % 3 === 0 ? "#332b23" : "#f8eedf"} strokeOpacity={i % 3 === 0 ? 0.45 : 0.86} strokeWidth={i % 3 === 0 ? 1 : 3.8} />)}
    <path d="M -20 305 C 90 140 315 220 435 67" fill="none" stroke="#ffba84" strokeWidth="1" />
  </>;
}

function Leaf() {
  return <g transform="translate(14,-4) rotate(-24 200 150)">
    <path d="M195 286 C64 223 64 77 205 18 C338 68 338 230 195 286Z" fill="#ffb77e" fillOpacity="0.36" stroke="#f2782c" strokeWidth="0.8" />
    <path d="M195 286 C183 207 226 94 205 18" fill="none" stroke="#e16a23" strokeWidth="1.3" />
    {Array.from({ length: 18 }, (_, i) => {
      const y = 44 + i * 12;
      const width = Math.sin((i + 1) / 20 * Math.PI) * 101;
      return <g key={i} fill="none" stroke={i > 10 ? "#716659" : "#ef7c32"} strokeWidth="0.65"><path d={`M ${201 + Math.sin(i) * 5} ${y + 24} Q ${160 - width / 4} ${y + 10} ${200 - width} ${y - 8}`} /><path d={`M ${201 + Math.sin(i) * 5} ${y + 24} Q ${240 + width / 4} ${y + 10} ${200 + width} ${y - 8}`} /></g>;
    })}
    <path d="M195 286 Q224 245 310 218 Q297 288 195 286Z" fill="#b3a895" fillOpacity="0.55" stroke="#827767" strokeWidth="0.7" />
  </g>;
}

function DataSurface() {
  const curve = (offset: number) => Array.from({ length: 100 }, (_, i) => {
    const t = i / 99;
    const x = 5 + t * 390;
    const y = 151 + Math.sin(t * Math.PI * 2 + offset * 0.017) * (58 + offset * 0.08) + offset * Math.cos(t * Math.PI) * 0.62;
    return `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ");
  return <>
    <g fill="none" stroke="#8f8069" strokeOpacity="0.25" strokeWidth="0.6">{Array.from({ length: 15 }, (_, i) => <g key={i}><path d={`M${i * 30} 0 V300`} /><path d={`M0 ${i * 25} H400`} /></g>)}</g>
    {Array.from({ length: 63 }, (_, i) => <path key={i} d={curve(i - 31)} fill="none" stroke={i > 24 && i < 41 ? "#fc5c0b" : "#6e6557"} strokeOpacity={i > 24 && i < 41 ? 0.85 : 0.36} strokeWidth={i > 24 && i < 41 ? 1.2 : 0.65} />)}
    {[52, 105, 180, 264, 344].map((x, i) => <g key={x}><circle cx={x} cy={120 + Math.sin(i * 2) * 50} r="3" fill="#ff5a00" /><path d={`M${x} ${120 + Math.sin(i * 2) * 50} V266`} stroke="#6e6557" strokeWidth="0.6" strokeDasharray="2 4" /></g>)}
  </>;
}

export default function ProjectArtwork({ kind, label }: Props) {
  return <svg className={`project-artwork artwork-${kind}`} viewBox="0 0 400 300" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="300" fill="#efe3d1" />
    {kind === "ribbons" ? <Ribbons /> : kind === "leaf" ? <Leaf /> : kind === "data" ? <DataSurface /> : <Volumes />}
  </svg>;
}
