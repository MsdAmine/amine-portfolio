export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export type ArchitectureNodeId = "request" | "gateway" | "order" | "product" | "order-db" | "product-db" | "eureka";
export interface ArchitectureDiagram {
  nodes: { id: ArchitectureNodeId; label: string }[];
  edges: { from: ArchitectureNodeId; to: ArchitectureNodeId; kind: "request" | "persistence" | "discovery"; label?: string }[];
  summary: string;
  caption: string;
}
export type ProjectMedia =
  | { kind: "architecture"; diagram: ArchitectureDiagram }
  | { kind: "screenshots"; images: ProjectImage[] };
export interface CaseStudy {
  context: string;
  problem: string;
  architecture: string[];
  implemented: string[];
  challenges: string[];
  currentStatus: string;
  planned?: string[];
}
export interface Project {
  id: string;
  title: string;
  category: string;
  status: "in-progress" | "completed" | "unspecified";
  description: string;
  technologies: string[];
  highlights: string[];
  github: string;
  live?: string;
  achievement?: string;
  media?: ProjectMedia;
  caseStudy?: CaseStudy;
  evidence: { url: string; revision: string; supports: string }[];
}
export type FeaturedProject = Project & { media: ProjectMedia; caseStudy: CaseStudy };

export const featuredProjects: FeaturedProject[] = [
  {
    "id": "ecommerce",
    "title": "E-commerce Microservices",
    "category": "Distributed backend",
    "status": "in-progress",
    "description": "An evolving e-commerce backend with product and order services, service discovery, gateway routing, and synchronous product validation during order creation.",
    "technologies": [
      "Java 21",
      "Spring Boot",
      "Spring Cloud Gateway",
      "Eureka",
      "OpenFeign",
      "PostgreSQL"
    ],
    "highlights": [
      "Service discovery and gateway routing",
      "Product validation through OpenFeign",
      "Separate product and order persistence"
    ],
    "github": "https://github.com/MsdAmine/ecommerce-microservices",
    "media": {
      "kind": "architecture",
      "diagram": {
        "nodes": [
          {
            "id": "request",
            "label": "External requests"
          },
          {
            "id": "gateway",
            "label": "API Gateway"
          },
          {
            "id": "order",
            "label": "Order Service"
          },
          {
            "id": "product",
            "label": "Product Service"
          },
          {
            "id": "order-db",
            "label": "Order PostgreSQL"
          },
          {
            "id": "product-db",
            "label": "Product PostgreSQL"
          },
          {
            "id": "eureka",
            "label": "Eureka discovery"
          }
        ],
        "edges": [
          {
            "from": "request",
            "to": "gateway",
            "kind": "request"
          },
          {
            "from": "gateway",
            "to": "order",
            "kind": "request"
          },
          {
            "from": "gateway",
            "to": "product",
            "kind": "request"
          },
          {
            "from": "order",
            "to": "product",
            "kind": "request",
            "label": "HTTP / OpenFeign"
          },
          {
            "from": "order",
            "to": "order-db",
            "kind": "persistence"
          },
          {
            "from": "product",
            "to": "product-db",
            "kind": "persistence"
          },
          {
            "from": "gateway",
            "to": "eureka",
            "kind": "discovery"
          },
          {
            "from": "order",
            "to": "eureka",
            "kind": "discovery"
          },
          {
            "from": "product",
            "to": "eureka",
            "kind": "discovery"
          }
        ],
        "caption": "Current source architecture · In progress",
        "summary": "External requests reach the API Gateway, which uses discovery-based routing to Order and Product services. Order Service retrieves product information over HTTP using OpenFeign. Each business service has its own PostgreSQL database configuration. The gateway and business services use Eureka for service discovery."
      }
    },
    "caseStudy": {
      "context": "An incremental learning project exploring the boundaries and integration of a distributed e-commerce backend.",
      "problem": "Keep product and order responsibilities separate while obtaining trusted product information when an order is created.",
      "architecture": [
        "Eureka registers services; Spring Cloud Gateway enables discovery-based routing.",
        "OpenFeign retrieves product details synchronously. Each business service has its own PostgreSQL configuration."
      ],
      "implemented": [
        "Product operations and order creation/retrieval",
        "Trusted price calculation, duplicate-product and stock-availability checks",
        "Order-status validation and product-service error mapping"
      ],
      "challenges": [
        "Handling missing products and unavailable upstream services without accepting invalid orders.",
        "Stock availability checks do not reserve inventory or guarantee distributed transactions."
      ],
      "currentStatus": "In progress. Product and order services are implemented; broader integration continues incrementally.",
      "planned": [
        "Kafka-based event-driven communication",
        "Docker Compose orchestration"
      ]
    },
    "evidence": [
      {
        "url": "https://github.com/MsdAmine/ecommerce-microservices/blob/5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e/order-service/src/main/java/com/msdamine/orderservice/service/OrderService.java",
        "revision": "5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e",
        "supports": "Order creation and validation"
      },
      {
        "url": "https://github.com/MsdAmine/ecommerce-microservices/blob/5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e/order-service/src/main/java/com/msdamine/orderservice/client/ProductClient.java",
        "revision": "5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e",
        "supports": "OpenFeign integration"
      },
      {
        "url": "https://github.com/MsdAmine/ecommerce-microservices/blob/5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e/api-gateway/src/main/resources/application.properties",
        "revision": "5e4a89c17ba39f0a0ca1367597f74d9f74bfa68e",
        "supports": "Discovery-based gateway routing"
      }
    ]
  },
  {
    "id": "cspj",
    "title": "CSPJ Mini-Mail",
    "category": "Internship project · Institutional messaging",
    "status": "unspecified",
    "description": "An institutional messaging platform combining TOTP authentication, role-based administration, and thread-based communication with attachments.",
    "technologies": [
      "ASP.NET Core 10",
      "React 19",
      "SQL Server",
      "EF Core",
      "JWT",
      "TOTP"
    ],
    "highlights": [
      "Password and TOTP authentication flow",
      "Role-restricted administration",
      "Participant-aware messaging and attachments"
    ],
    "github": "https://github.com/MsdAmine/cspj-mini-mail",
    "media": {
      "kind": "screenshots",
      "images": [
        {
          "src": "/exhibition/projects/cspj/desktop-03-administration-1440.webp",
          "alt": "CSPJ Mini-Mail administration dashboard showing fictional demo users and conversations.",
          "width": 1440,
          "height": 900
        }
      ]
    },
    "caseStudy": {
      "context": "An internship project supporting institutional communication and administrative workflows.",
      "problem": "Combine controlled access with individual and group messaging, shared threads, and attachments.",
      "architecture": [
        "React communicates with an ASP.NET Core API backed by EF Core and SQL Server.",
        "JWT sessions and TOTP verification support authentication; role and participant checks control access."
      ],
      "implemented": [
        "Password/TOTP login and role-restricted administration",
        "Direct and group threads with participant authorization",
        "Attachment handling and narrow-audience password-reset tokens"
      ],
      "challenges": [
        "Separating authentication stages and password-reset token purpose.",
        "Checking thread participation and handling message content on the server."
      ],
      "currentStatus": "Internship implementation covering authentication, administration, and institutional messaging."
    },
    "evidence": [
      {
        "url": "https://github.com/MsdAmine/cspj-mini-mail/blob/d2736ac63bc1723a8d81ac341ab8fdae26514397/Backend/CspjMail.Api/Controllers/AuthController.cs",
        "revision": "d2736ac63bc1723a8d81ac341ab8fdae26514397",
        "supports": "Authentication and password-reset token scope"
      },
      {
        "url": "https://github.com/MsdAmine/cspj-mini-mail/blob/d2736ac63bc1723a8d81ac341ab8fdae26514397/Backend/CspjMail.Api/Controllers/MessagesController.cs",
        "revision": "d2736ac63bc1723a8d81ac341ab8fdae26514397",
        "supports": "Messaging and participant checks"
      },
      {
        "url": "https://github.com/MsdAmine/cspj-mini-mail/blob/d2736ac63bc1723a8d81ac341ab8fdae26514397/Backend/CspjMail.Api/Controllers/AdminController.cs",
        "revision": "d2736ac63bc1723a8d81ac341ab8fdae26514397",
        "supports": "Role-based administration"
      }
    ]
  }
];

export const otherProjects: Project[] = [
  {
    "id": "nutrisafe",
    "title": "NutriSafe / SafeBite",
    "category": "EMSI Tech Hackathon",
    "status": "unspecified",
    "achievement": "Team achievement · 3rd place",
    "description": "A collaborative Android hackathon project for scanning products and presenting ingredient and allergen information.",
    "technologies": [
      "Android",
      "Java",
      "Firebase",
      "ML Kit",
      "Retrofit"
    ],
    "highlights": [
      "Barcode scanning and allergen-aware product information"
    ],
    "github": "https://github.com/MsdAmine/SafeBite",
    "live": "https://nutrisafe-website.vercel.app/",
    "media": {
      "kind": "screenshots",
      "images": [
        {
          "src": "/projects/nutrisafe-1.png",
          "alt": "NutriSafe home screen and scan categories",
          "width": 418,
          "height": 805
        },
        {
          "src": "/projects/nutrisafe-2.png",
          "alt": "NutriSafe recent product scans",
          "width": 418,
          "height": 785
        }
      ]
    },
    "evidence": [
      {
        "url": "https://github.com/MsdAmine/SafeBite/blob/138c6aea25cb4eccfd1221e23a32b4513b4c4c2c/app/src/main/java/com/example/nutrisafe/service/SuggestionsEngine.java",
        "revision": "138c6aea25cb4eccfd1221e23a32b4513b4c4c2c",
        "supports": "API-based product suggestions and filtering"
      }
    ]
  },
  {
    "id": "artisan",
    "title": "Artisan Marketplace",
    "category": "Full-stack marketplace",
    "status": "unspecified",
    "description": "A marketplace connecting customers and artisans through product discovery, ordering, and graph-based recommendations.",
    "technologies": [
      "React",
      "TypeScript",
      "Express",
      "MongoDB",
      "Neo4j",
      "Redis"
    ],
    "highlights": [
      "Graph-based recommendations and Redis caching"
    ],
    "github": "https://github.com/MsdAmine/artisan-marketplace",
    "media": {
      "kind": "screenshots",
      "images": [
        {
          "src": "/projects/artisan-marketplace.png",
          "alt": "Artisan Marketplace product catalog with filters",
          "width": 800,
          "height": 590
        }
      ]
    },
    "evidence": [
      {
        "url": "https://github.com/MsdAmine/artisan-marketplace/blob/635ccc2656639db117badfd76aa1d8ac4512bfe0/backend/routes/recommendations.js",
        "revision": "635ccc2656639db117badfd76aa1d8ac4512bfe0",
        "supports": "Graph recommendations and caching"
      }
    ]
  },
  {
    "id": "recruitment",
    "title": "E-Recruitment System",
    "category": "Recruitment platform",
    "status": "completed",
    "description": "A recruitment platform supporting candidate applications, recruiter job management, application status tracking, and notifications.",
    "technologies": [
      "Java 17",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "JWT"
    ],
    "highlights": [
      "Candidate applications and recruiter ownership checks"
    ],
    "github": "https://github.com/MsdAmine/e-recrutement-system",
    "media": {
      "kind": "screenshots",
      "images": [
        {
          "src": "/projects/e-recruitment-preview.webp",
          "alt": "E-Recruitment recruiter dashboard with job offer and application statistics using fictional demonstration data",
          "width": 1440,
          "height": 900
        }
      ]
    },
    "evidence": [
      {
        "url": "https://github.com/MsdAmine/e-recrutement-system/blob/2e42021d01c1042eabcdf16c6a0e9e207011f82f/backend/src/main/java/com/erecruitment/backend/application/service/JobApplicationService.java",
        "revision": "2e42021d01c1042eabcdf16c6a0e9e207011f82f",
        "supports": "Applications, ownership checks, status changes and notifications"
      }
    ]
  }
];
