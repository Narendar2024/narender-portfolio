export const projects = [
  {
    name: "BHK Properties",
    challenge: {
      title: "How do you search across different property types?",
      problem:
        "An apartment and a plot need different listing details. A single form with every possible field makes listings harder to complete and search.",
      solution:
        "I built support for custom fields by property type in the NestJS API, with Prisma and PostgreSQL behind the catalog.",
      decisions:
        "I tied field configuration to the property type. Search also accounts for geography, expanding to nearby markets when the selected area has limited inventory.",
      outcome:
        "Administrators can change the fields for one property type. Buyers can discover nearby listings without starting a new search.",
    },
    category: "Real Estate",
    accent: "#EC4899",
    secondary: "#E11D48",
    url: "https://bhkprops.com",
    stack: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL (Neon)",
      "Next.js",
      "Argon2",
      "Sharp",
      "Cloudinary",
      "PM2",
      "Nginx",
    ],
    role: "Backend & Full-Stack Deployment",
    points: [
      "Built smart property search APIs that automatically expand results to nearby markets and support dynamic custom fields by property type.",
      "Secured 3 admin roles using Argon2 password hashing, JWTs in HTTP-only cookies, and immutable audit logs.",
      "Automated image watermarking with Sharp and Cloudinary. Migrated PostgreSQL to Neon and deployed bhkprops.com on Linux with PM2, Nginx, and Let's Encrypt.",
    ],
    flow: "Next.js Web/Admin → NestJS API → Argon2/JWT RBAC → Sharp + Cloudinary → Neon Postgres",
    shots: [
      {
        src: "/images/bhk/04-web-home-hero.png",
        caption:
          "Public Web Portal — City-first search hero with multi-filter discovery",
        tag: "Website",
      },
      {
        src: "/images/bhk/07-web-city-hyderabad.png",
        caption:
          "City & Locality Discovery — Dynamic listings backed by nearby-market search",
        tag: "Website",
      },
      {
        src: "/images/bhk/02-dashboard.png",
        caption:
          "Enterprise Admin Dashboard — Live KPIs & immutable audit activity trail",
        tag: "Admin Panel",
      },
      {
        src: "/images/bhk/03-properties-list.png",
        caption:
          "Property Inventory & Priority — Multi-state catalog with custom priority ranking",
        tag: "Admin Panel",
      },
      {
        src: "/images/bhk/07-custom-fields.png",
        caption:
          "Dynamic Property Fields — Configurable schema fields per property type",
        tag: "Admin Panel",
      },
    ],
    title: "Pan-India Real Estate Platform & Enterprise Admin",
  },
  {
    name: "Ramesh Makeup Studio & Skill Vault",
    challenge: {
      title: "Can an artist take this booking?",
      problem:
        "A service can have an open slot while the chosen artist is already booked. Advance and balance payments also arrive at different points in the booking.",
      solution:
        "I implemented service-specific slots, conflict detection and artist assignment, with Razorpay webhooks for payments and refunds.",
      decisions:
        "I checked availability at the service and artist level. Socket.IO and Redis carried live updates, while BullMQ handled settlement and notification work in the background.",
      outcome:
        "Staff can identify conflicts before assigning an artist and track the booking across advance payments, final balances and refunds.",
    },
    category: "Marketplace & SaaS",
    accent: "#BE185D",
    secondary: "#F43F5E",
    url: "",
    stack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Razorpay",
    ],
    role: "Backend Developer",
    points: [
      "Built multi-role APIs serving customers, artists, administrators, and academy learners across two unified workspaces.",
      "Implemented per-service booking slots, conflict detection, artist assignment, course enrollment, and learner progress tracking.",
      "Handled advance and balance payments (plus refunds) via Razorpay webhooks. Used BullMQ for settlement/notification jobs and Socket.IO + Redis for live booking updates and chat.",
    ],
    flow: "Client/Artist/LMS → Express API → PostgreSQL + Prisma → Redis + Socket.IO → BullMQ → Razorpay Webhooks",
    shots: [
      {
        src: "/images/beauty/02-beauty-dashboard.png",
        caption:
          "Marketplace Operations — 14-day booking volume, gross collections & artist telemetry",
        tag: "Admin Panel",
      },
      {
        src: "/images/beauty/08-beauty-revenue-analytics.png",
        caption:
          "Revenue & Settlement Analytics — Online platform, artist-collected & advance-kept tracking",
        tag: "Admin Panel",
      },
      {
        src: "/images/beauty/12-platform-dashboard.png",
        caption:
          "Platform Control Center — Unified governance for Beauty Marketplace & Skill Vault LMS",
        tag: "Admin Panel",
      },
    ],
    title: "Beauty Booking Marketplace & LMS",
  },
  {
    name: "AP Messenger",
    challenge: {
      title: "What happens to bookmarks after sign-in?",
      problem:
        "A guest may save a story before signing in to an account that already has its own bookmarks and reading history.",
      solution:
        "I added a merge to the sign-in flow so guest activity carries over to the authenticated account.",
      decisions:
        "The merge covers three kinds of activity. Likes and bookmarks reflect explicit choices, while reading history records stories the reader has visited. I preserved both guest and account activity.",
      outcome:
        "Readers can continue with their saved stories and history after signing in, without having to find each article again.",
    },
    category: "Media & News",
    accent: "#DC2626",
    secondary: "#3B82F6",
    url: "",
    stack: [
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Firebase (FCM)",
      "Next.js",
      "Jest",
      "Supertest",
      "Sentry",
      "GitHub Actions",
      "DigitalOcean",
    ],
    role: "Backend & DevOps Developer",
    points: [
      "Built Telugu and English publishing APIs serving the public website, mobile apps, and editorial admin console.",
      "Seamlessly merged and preserved guest likes, bookmarks, and reading history when readers signed in.",
      "Added topic-based & multicast push notifications with Firebase (FCM), unit/integration tests with Jest & Supertest, Sentry error tracking, and automated DigitalOcean CI/CD via GitHub Actions.",
    ],
    flow: "Web / Mobile / CMS → Express API → PostgreSQL → Firebase FCM Batching → Sentry + GitHub Actions",
    shots: [
      {
        src: "/images/ap-messenger/02-dashboard.png",
        caption:
          "Editorial Admin Console — Live publishing stats & category feed distribution",
        tag: "Admin Panel",
      },
      {
        src: "/images/ap-messenger/01-home-telugu.png",
        caption:
          "Telugu News Portal — Featured carousel, breaking ticker & live category feeds",
        tag: "Website",
      },
      {
        src: "/images/ap-messenger/05-article-detail.png",
        caption:
          "Article Reader View — Bilingual story delivery with related news sidebar",
        tag: "Website",
      },
      {
        src: "/images/ap-messenger/06-notifications.png",
        caption:
          "FCM Push Notifications Manager — Automated breaking-news alerts & multicast batching",
        tag: "Admin Panel",
      },
    ],
    title: "Bilingual Telugu & English News Platform & CMS",
  },
  {
    name: "MyVilej",
    challenge: {
      title: "How do you refresh a village feed?",
      problem:
        "A village feed combines local posts with content from broader regions. A cached feed can become outdated when a regional post changes.",
      solution:
        "I organized content by state, district, constituency, mandal and village, then used Redis to cache mobile feeds.",
      decisions:
        "I used revision-based invalidation to mark older feed data as stale and Redis pipelining to batch operations. The five geographic levels also support targeted broadcasts.",
      outcome:
        "The app can reuse cached results for repeated reads and refresh affected feeds after changes. Administrators can preview a broadcast for the selected audience.",
    },
    category: "Community Platform",
    accent: "#10B981",
    secondary: "#0D9488",
    url: "",
    stack: [
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "MSG91",
      "Firebase (FCM)",
      "Next.js",
    ],
    role: "Backend Developer",
    points: [
      "Developed hyperlocal community news, events, marketplace, status/ads, and donation APIs organized across a 5-level geographic hierarchy (State → District → Constituency → Mandal → Village).",
      "Implemented Redis caching with pipeline revision invalidation for fast mobile feeds and MSG91 OTP authentication.",
      "Built multilingual category management (Telugu, Kannada, Marathi), dynamic daily pricing/discounts, RBAC, and geo-targeted push notification broadcasts with live mobile preview.",
    ],
    flow: "Mobile App / Admin → Express API → MSG91 OTP + RBAC → Redis Cache → PostgreSQL → BullMQ Broadcasts",
    shots: [
      {
        src: "/images/myvilej/02-dashboard.png",
        caption:
          "System Overview — User metrics, KYC/incharge stats & 14-day revenue analytics",
        tag: "Admin Panel",
      },
      {
        src: "/images/myvilej/02b-dashboard-insights.png",
        caption:
          "Regional Hotspots & Services — Top active villages & platform-wide post breakdown",
        tag: "Admin Panel",
      },
      {
        src: "/images/myvilej/04-categories.png",
        caption:
          "Multilingual Categories — Expandable taxonomy with Telugu, Kannada & Marathi scripts",
        tag: "Admin Panel",
      },
      {
        src: "/images/myvilej/12-notifications.png",
        caption:
          "Geo-Targeted Notifications — Multi-level audience targeting with live mobile preview",
        tag: "Admin Panel",
      },
      {
        src: "/images/myvilej/13-payment-reports.png",
        caption:
          "Payment Reports — Captured revenue KPIs & filterable transaction ledger",
        tag: "Admin Panel",
      },
    ],
    title: "Hyperlocal Village Community & Marketplace Platform",
  },
];
export type Project = (typeof projects)[number];
export const systems = [
  {
    name: "KraftMyEvent",
    stack: ["Node.js", "Express.js", "MySQL", "Razorpay", "Brevo"],
    description:
      "Prevented ticket overselling during concurrent bookings using database transactions and row-level locking. Integrated Razorpay payment verification plus Brevo email & WhatsApp notifications.",
    flow: "Booking → DB Row Lock → Razorpay → Brevo/WhatsApp",
  },
  {
    name: "ExactFit",
    stack: ["Node.js", "Express.js", "MySQL", "Stripe"],
    description:
      "Implemented Stripe subscriptions, prorated plan upgrades, and invoice webhooks for a property services platform, alongside APIs for technician bookings, emergency requests, and quotations.",
    flow: "Plan Upgrade → Stripe Proration → Invoice Webhook → Technician Dispatch",
  },
  {
    name: "Platix",
    stack: ["Node.js", "Express.js", "MySQL", "Cashfree"],
    description:
      "Implemented Cashfree split payments and automated settlement calculations for clinics and diagnostic labs.",
    flow: "Patient Payment → Cashfree Split → Clinic & Lab Settlements",
  },
  {
    name: "Servostay",
    stack: ["Node.js", "Express.js", "PostgreSQL"],
    description:
      "Built backend APIs for property availability checks, dynamic pricing rules, and vendor bookings.",
    flow: "Search → Availability Check → Dynamic Pricing → Vendor Booking",
  },
];
