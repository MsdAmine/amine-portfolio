// The approved Stage 4.3.3 studies. Content follows the verified
// inventory, CSPJ source evidence and approved native Android capture records.
// Metadata and full-resolution links retain the exact approved exports.
// Responsive delivery previews are derived separately, without replacing originals.
export type StudyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const cspjStudy = {
  technologies: ["React 19", "ASP.NET Core 10", "EF Core / SQL Server", "JWT / TOTP"],
  overview: "An internship project connecting institutional messaging with role-based administration. A React client communicates with an ASP.NET Core API, backed by EF Core and SQL Server.",
  administration: {
    src: "/exhibition/projects/cspj/desktop-03-administration-1440.webp",
    width: 1440,
    height: 900,
    alt: "CSPJ Mini-Mail administration dashboard showing fictional demo users and conversations.",
    caption: "Administration dashboard · Four fictional accounts and six seeded conversations. These are demo counts, not institutional usage.",
  },
  inbox: {
    src: "/exhibition/projects/cspj/desktop-01-inbox-1440.webp",
    width: 1440,
    height: 900,
    alt: "CSPJ Mini-Mail inbox for a fictional staff account, with six demo conversations and no thread selected.",
    caption: "Staff inbox · Six fictional conversations, before opening a thread. The empty reading pane is the application's actual initial state.",
  },
};

export const safeBiteStudy = {
  technologies: ["Native Android", "Java", "Firebase Auth", "Cloud Firestore"],
  overview: "A collaborative Android hackathon project exploring product information and personal preferences. This study focuses on the native home and profile interfaces, captured from the actual application with fictional data.",
  home: {
    src: "/exhibition/projects/nutrisafe/android-01-home.webp",
    width: 1080,
    height: 2400,
    alt: "Native Android home with original vector glyphs, three fictional demo preferences and empty scan history.",
    caption: "Home · Native Android capture with three fictional preferences and an empty scan history.",
  },
  profile: {
    src: "/exhibition/projects/nutrisafe/android-02-profile.webp",
    width: 1080,
    height: 2400,
    alt: "Native Android profile for fictional Nora Demo with an original vector avatar and three synthetic preferences.",
    caption: "Profile · Fictional account and synthetic preferences, stored through isolated Firebase emulators.",
  },
};
