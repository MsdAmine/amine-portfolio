import type { StudyImage } from "./projectStudies";

// Exact approved image URLs, dimensions and captions from the Phase 4.2 manifests.
// All rights/provenance records remain beside the unchanged source WebPs.
export const studyImages: Record<string, StudyImage[]> = {
  "recruitment": [
    {
      "src": "/exhibition/projects/v082-e-recruitment-dashboard.webp",
      "width": 1440,
      "height": 900,
      "alt": "Recruiter dashboard with fictional demo data.",
      "caption": "Recruiter dashboard with fictional demo data."
    }
  ],
  "learnova": [
    {
      "src": "/exhibition/projects/v016-learnova-dashboard-desktop.webp",
      "width": 1440,
      "height": 900,
      "alt": "Learnova learner dashboard with demo course enrollments.",
      "caption": "Learnova learner dashboard with demo course enrollments."
    },
    {
      "src": "/exhibition/projects/v005-learnova-content-builder.webp",
      "width": 1440,
      "height": 900,
      "alt": "Learnova instructor content builder with demo lessons.",
      "caption": "Learnova instructor content builder with demo lessons."
    },
    {
      "src": "/exhibition/projects/v018-learnova-lesson-player.webp",
      "width": 1440,
      "height": 900,
      "alt": "Learnova lesson player with demo course content.",
      "caption": "Learnova lesson player with demo course content."
    },
    {
      "src": "/exhibition/projects/v048-learnova-dashboard-mobile.webp",
      "width": 390,
      "height": 844,
      "alt": "Learnova learner dashboard in its mobile layout.",
      "caption": "Learnova learner dashboard in its mobile layout."
    }
  ],
  "artisan": [
    {
      "src": "/exhibition/projects/artisan/desktop-01-catalog@2x.webp",
      "width": 2850,
      "height": 3148,
      "alt": "Product catalog: four fictional listings, real API data, CC0 illustrations, no fake reviews",
      "caption": "Product catalog: four fictional listings, real API data, CC0 illustrations, no fake reviews. Photographs are The Met CC0 illustrations of museum objects, not products offered for sale or made by the fictional artisans."
    },
    {
      "src": "/exhibition/projects/artisan/desktop-02-product-details@2x.webp",
      "width": 2880,
      "height": 2200,
      "alt": "Actual product-details modal with fictional listing description and CC0 provenance disclaimer",
      "caption": "Actual product-details modal with fictional listing description and CC0 provenance disclaimer. Photographs are The Met CC0 illustrations of museum objects, not products offered for sale or made by the fictional artisans."
    },
    {
      "src": "/exhibition/projects/artisan/desktop-03-cart@2x.webp",
      "width": 2850,
      "height": 2226,
      "alt": "Actual cart after two UI add-to-cart actions and a quantity update; synthetic totals, no order/payment submitted",
      "caption": "Actual cart after two UI add-to-cart actions and a quantity update; synthetic totals, no order/payment submitted. Photographs are The Met CC0 illustrations of museum objects, not products offered for sale or made by the fictional artisans."
    }
  ],
  "carwash": [
    {
      "src": "/exhibition/projects/carwash/desktop-03-administration@2x.webp",
      "width": 2880,
      "height": 2000,
      "alt": "Administration dashboard showing fictional demo records and substituted original illustrations.",
      "caption": "Administration dashboard with fictional demo data and original programmatic illustrations substituted only in the isolated capture copy. Images depict no real customer, vehicle or business; dashboard ledger amounts are synthetic."
    },
    {
      "src": "/exhibition/projects/carwash/desktop-01-booking-services@2x.webp",
      "width": 2880,
      "height": 2000,
      "alt": "Booking service selection showing fictional demo records and substituted original illustrations.",
      "caption": "Booking service selection with fictional demo data and original programmatic illustrations substituted only in the isolated capture copy. Images depict no real customer, vehicle or business; dashboard ledger amounts are synthetic."
    },
    {
      "src": "/exhibition/projects/carwash/desktop-05-staff-workflow@2x.webp",
      "width": 2880,
      "height": 2200,
      "alt": "Staff started-job workflow showing fictional demo records and substituted original illustrations.",
      "caption": "Staff started-job workflow with fictional demo data and original programmatic illustrations substituted only in the isolated capture copy. Images depict no real customer, vehicle or business; dashboard ledger amounts are synthetic."
    }
  ],
  "medical": [
    {
      "src": "/exhibition/projects/medical/desktop-01-administration@2x.webp",
      "width": 3200,
      "height": 2200,
      "alt": "Administration dashboard showing fictional medical-demo.test accounts and synthetic demonstration records.",
      "caption": "Administration dashboard with entirely fictional demo accounts, patients, appointments and inventory in a disposable database. No patient records or real transactions are represented."
    },
    {
      "src": "/exhibition/projects/medical/desktop-02-appointment-calendar@2x.webp",
      "width": 3200,
      "height": 2200,
      "alt": "Appointment calendar showing fictional medical-demo.test accounts and synthetic demonstration records.",
      "caption": "Appointment calendar with entirely fictional demo accounts, patients, appointments and inventory in a disposable database. No patient records or real transactions are represented."
    },
    {
      "src": "/exhibition/projects/medical/desktop-03-inventory@2x.webp",
      "width": 3200,
      "height": 2200,
      "alt": "Inventory management showing fictional medical-demo.test accounts and synthetic demonstration records.",
      "caption": "Inventory management with entirely fictional demo accounts, patients, appointments and inventory in a disposable database. No patient records or real transactions are represented."
    }
  ],
  "javascript": [
    {
      "src": "/exhibition/projects/javascript/desktop-01-warehouse-dashboard@2x.webp",
      "width": 2880,
      "height": 2000,
      "alt": "Warehouse dashboard with fictional warehouse records and original demo icons. Dashboard greeting: Welcome Amine!.",
      "caption": "Warehouse dashboard from a team project, captured with fictional local Firebase-emulator records and original demo profile/navigation illustrations. No real users, transactions or revenue are represented. The approved Welcome Amine! greeting was substituted in the capture environment only; it does not change team attribution."
    },
    {
      "src": "/exhibition/projects/javascript/desktop-02-products@2x.webp",
      "width": 2880,
      "height": 2000,
      "alt": "Product inventory with fictional warehouse records and original demo icons.",
      "caption": "Product inventory from a team project, captured with fictional local Firebase-emulator records and original demo profile/navigation illustrations. No real users, transactions or revenue are represented."
    },
    {
      "src": "/exhibition/projects/javascript/desktop-03-sales-history@2x.webp",
      "width": 2880,
      "height": 2000,
      "alt": "Sales history with fictional warehouse records and original demo icons.",
      "caption": "Sales history from a team project, captured with fictional local Firebase-emulator records and original demo profile/navigation illustrations. No real users, transactions or revenue are represented."
    }
  ],
  "nutrisafe-web": [
    {
      "src": "/exhibition/projects/nutrisafe-web/desktop-01-landing.webp",
      "width": 3200,
      "height": 2200,
      "alt": "NutriSafe collaborative project website landing with explicitly illustrative phone concepts.",
      "caption": "Actual local rendering of the NutriSafe Website with owner-authorized capture-only copy and layout changes. The phone artwork is explicitly illustrative, with example content; it is not an Android screenshot or a live product assessment."
    },
    {
      "src": "/exhibition/projects/nutrisafe-web/desktop-02-features.webp",
      "width": 3200,
      "height": 1600,
      "alt": "NutriSafe website feature cards with neutral project descriptions and illustrative-interface disclosure.",
      "caption": "Actual website feature cards reached through the native Features navigation link. The revised copy describes website categories, illustrative concepts and presentation behavior, without claiming verified Android, AI or medical capabilities."
    }
  ],
  "ckd": [
    {
      "src": "/exhibition/projects/ckd/desktop-01-empty-1440.webp",
      "width": 1440,
      "height": 900,
      "alt": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim.",
      "caption": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim."
    },
    {
      "src": "/exhibition/projects/ckd/desktop-04-result-1440.webp",
      "width": 1440,
      "height": 900,
      "alt": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim.",
      "caption": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim."
    },
    {
      "src": "/exhibition/projects/ckd/mobile-02-result-390.webp",
      "width": 390,
      "height": 844,
      "alt": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim.",
      "caption": "Actual educational CKD Streamlit interface with synthetic inputs. Not a diagnosis or performance claim."
    }
  ]
};
