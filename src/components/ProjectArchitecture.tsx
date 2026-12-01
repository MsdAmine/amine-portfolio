import { useId } from "react";
import type { ArchitectureDiagram, ArchitectureNodeId } from "../data/projects";

type Layout = Record<ArchitectureNodeId, [number, number]>;
const desktop: Layout = {
  request: [200, 12], gateway: [200, 90], order: [20, 210], product: [380, 210],
  "order-db": [20, 305], "product-db": [380, 305], eureka: [200, 390],
};
const mobile: Layout = {
  request: [70, 12], gateway: [70, 90], order: [70, 210], product: [70, 410],
  "order-db": [70, 305], "product-db": [70, 505], eureka: [70, 610],
};

function ProjectArchitecture({ diagram }: { diagram: ArchitectureDiagram }) {
  const id = useId();
  function drawing(compact: boolean) {
    const layout = compact ? mobile : desktop;
    const paths: Record<string, string> = compact ? {
      "request-gateway": "M150 58V90", "gateway-order": "M150 136V210",
      "gateway-product": "M70 113H45V433H70", "order-product": "M230 233H275V433H230",
      "order-order-db": "M150 256V305", "product-product-db": "M150 456V505",
      "gateway-eureka": "M70 113H5V633H70", "order-eureka": "M70 233H15V633H70",
      "product-eureka": "M70 433H25V633H70",
    } : {
      "request-gateway": "M280 58V90", "gateway-order": "M280 136V170H100V210",
      "gateway-product": "M280 170H460V210", "order-product": "M180 233H380",
      "order-order-db": "M100 256V305", "product-product-db": "M460 256V305",
      "gateway-eureka": "M360 113H550V413H360", "order-eureka": "M20 233H5V413H200",
      "product-eureka": "M540 233H550V413H360",
    };
    const variant = compact ? "mobile" : "desktop";
    return (
      <svg viewBox={compact ? "0 0 300 675" : "0 0 560 450"} role="img" aria-labelledby={`${id}-${variant}-title ${id}-${variant}-description`} className={`project-architecture-svg project-architecture-${variant}`}>
        <title id={`${id}-${variant}-title`}>E-commerce Microservices architecture</title>
        <desc id={`${id}-${variant}-description`}>{diagram.summary}</desc>
        <defs>
          <marker id={`${id}-${variant}-arrow`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
            <path d="M0 0L6 3L0 6" className="fill-muted" />
          </marker>
        </defs>
        {diagram.edges.map((edge) => (
          <path key={`${edge.from}-${edge.to}`} d={paths[`${edge.from}-${edge.to}`]} className={edge.kind === "discovery" ? "project-discovery-edge" : "project-request-edge"} markerEnd={edge.kind === "discovery" ? undefined : `url(#${id}-${variant}-arrow)`} />
        ))}
        {diagram.nodes.map((node) => {
          const [x, y] = layout[node.id];
          const database = node.id.endsWith("-db");
          return (
            <g key={node.id} className={node.id === "gateway" ? "project-diagram-node project-diagram-gateway" : "project-diagram-node"}>
              <rect x={x} y={y} width="160" height="46" rx="4" />
              <text x={x + 80} y={y + (database ? 19 : 28)}>
                {database ? <><tspan x={x + 80}>{node.id === "order-db" ? "Order" : "Product"}</tspan><tspan x={x + 80} dy="18">PostgreSQL</tspan></> : node.label}
              </text>
            </g>
          );
        })}
        <text x={compact ? 263 : 280} y={compact ? 333 : 222} textAnchor="middle" transform={compact ? "rotate(-90 263 333)" : undefined} className="project-edge-label">
          {diagram.edges.find((edge) => edge.label)?.label}
        </text>
      </svg>
    );
  }
  return (
    <figure className="min-w-0">
      {drawing(false)}
      {drawing(true)}
      <figcaption className="mt-4 border-t border-border pt-4 text-xs text-muted">
        <p>{diagram.caption}</p>
        <p className="mt-2">Solid arrows: application calls & persistence · Dashed lines: registration / discovery</p>
      </figcaption>
    </figure>
  );
}
export default ProjectArchitecture;
