import { useSearchParams } from "react-router";

export default function Entrance() {
  const [params] = useSearchParams();
  const percentage = Math.min(100, Math.max(0, (Number.isFinite(Number(params.get("progress") ?? 63)) ? Number(params.get("progress") ?? 63) : 63)));
  return <div className="entrance-composition"><div className="entrance-orbit" aria-hidden="true" /><div className="entrance-drafting" aria-hidden="true"><span /><span /><i /><b /></div><p className="technical-label entrance-caption">The<br />interactive<br />exhibition<span /></p><div className="entrance-name"><h1>Amine<br />Moussaid</h1><p className="technical-label">Portfolio / 2027</p></div><div className="entrance-progress"><span>{percentage}%</span><div><i style={{ width: `${percentage}%` }} /></div></div><span className="entrance-bottom-tick" aria-hidden="true" /></div>;
}
