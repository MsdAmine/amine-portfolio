import { useSearchParams } from "react-router";
import EntranceComposition from "../components/EntranceComposition";

export default function Entrance() {
  const [params] = useSearchParams();
  const percentage = Math.min(100, Math.max(0, (Number.isFinite(Number(params.get("progress") ?? 63)) ? Number(params.get("progress") ?? 63) : 63)));
  return <EntranceComposition percentage={percentage} />;
}
