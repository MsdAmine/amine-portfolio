type EntranceCompositionProps = { percentage: number; cinematic?: boolean };

export default function EntranceComposition({ percentage, cinematic = false }: EntranceCompositionProps) {
  return <div className="entrance-composition">
    <div className="entrance-orbit" aria-hidden="true" />
    <div className="entrance-drafting" aria-hidden="true"><span /><span /><i /><b /></div>
    <p className="technical-label entrance-caption">The<br />interactive<br />exhibition<span /></p>
    <div className="entrance-name">
      <h1 aria-label="Amine Moussaid">{cinematic ? <><span className="entrance-name-line" aria-hidden="true">Amine</span><span className="entrance-name-line" aria-hidden="true">Moussaid</span></> : <>Amine<br />Moussaid</>}</h1>
      <p className="technical-label">Portfolio / 2027</p>
    </div>
    <div className="entrance-progress" role="progressbar" aria-label="Essential page readiness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
      <span>{percentage}%</span><div><i style={{ width: `${percentage}%` }} /></div>
    </div>
    <span className="entrance-bottom-tick" aria-hidden="true" />
  </div>;
}
