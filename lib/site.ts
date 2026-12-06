export const site = {
  name: "#LABS Coaching",
  tagline: ["COMMITMENT", "DISCIPLINE", "RESULTS"] as const,
  metadata: {
    title: "#LABS Coaching — Online Coaching | Build a Better You",
    description:
      "Online coaching for body transformation, muscle growth, fat loss and competitive bodybuilding. Individual meal and workout plans with weekly check-ins.",
  },
  nav: [
    { label: "PACKAGES", href: "#packages" },
    { label: "WHAT'S INCLUDED", href: "#included" },
    { label: "HOW IT WORKS", href: "#how" },
    { label: "CONTACT", href: "#contact" },
  ] as const,
  hero: {
    eyebrow: "ONLINE COACHING",
    titleLine1: "BUILD A",
    titleLine2: "BETTER YOU.",
    body: "Personal online coaching for body transformation, muscle growth, fat loss and competitive bodybuilding — with a plan built around you and weekly adjustments that keep you moving.",
    primaryCta: { label: "SEE PACKAGES", href: "#packages" },
    secondaryCta: { label: "BOOK A CONSULT", href: "#contact" },
  },
  packages: {
    eyebrow: "PACKAGES & PRICING",
    title: "CHOOSE YOUR PROGRAM",
    subtitle:
      "Two coaching tracks. Same level of attention, structure and accountability.",
    footnote: "All prices in Swiss francs (CHF).",
    items: [
      {
        id: "lifestyle" as const,
        number: "01 /",
        title: "LIFESTYLE COACHING",
        badge: { label: "6-MONTH PROGRAM", variant: "outline" as const },
        chips: ["Body Transformation", "Muscle Growth", "Fat Loss"],
        price: { currency: "CHF", amount: "180.00", period: "/ MONTH" },
        rows: [
          {
            icon: "calendar" as const,
            label: "Initial payment — 2 months in advance",
            value: "CHF 360.00",
          },
          {
            icon: "lock" as const,
            label: "6-month lock-in (CHF 180.00 / month)",
            value: "CHF 1,080.00",
          },
        ],
        cta: {
          label: "START LIFESTYLE COACHING",
          href: "#contact?package=lifestyle",
        },
        featured: false,
      },
      {
        id: "competition" as const,
        number: "02 /",
        title: "COMPETITION PREP & OFF-SEASON",
        badge: { label: "FOR ATHLETES", variant: "solid" as const },
        chips: [
          "Competitive Bodybuilding",
          "Off-Season Development",
          "Stage Preparation",
        ],
        price: { currency: "CHF", amount: "200.00", period: "/ MONTH" },
        rows: [
          {
            icon: "calendar" as const,
            label: "Initial payment — first 3 months in advance",
            value: "CHF 600.00",
          },
        ],
        cta: {
          label: "START COMPETITION PREP",
          href: "#contact?package=competition",
        },
        featured: true,
      },
    ],
  },
  included: {
    eyebrow: "EVERY PACKAGE INCLUDES",
    title: "WHAT'S INCLUDED",
    body: "Everything you need to train, eat and recover with purpose — built for you and adjusted every week.",
    features: [
      {
        icon: "meal-plan" as const,
        title: "Individualized Meal Plan",
        text: "Nutrition matched to your body, goal and schedule.",
      },
      {
        icon: "workout-plan" as const,
        title: "Customized Workout Plan",
        text: "Training split and progression designed around you.",
      },
      {
        icon: "weekly-check-in" as const,
        title: "Weekly Check-In & Adjustments",
        text: "Progress reviewed weekly, plan updated as you go.",
      },
      {
        icon: "supplements" as const,
        title: "Supplementation Guidance",
        text: "Clear direction on what to take and when.",
      },
      {
        icon: "blood-markers" as const,
        title: "Analysis of Blood Markers",
        text: "Your bloodwork reviewed to guide decisions.",
      },
      {
        icon: "aas-peptides" as const,
        title: "AAS & Peptide Suggestion",
        // TODO: owner to supply description
        text: null,
      },
      {
        icon: "direct-message" as const,
        title: "Direct Message Support",
        text: "Ongoing access to your coach whenever questions come up.",
      },
    ],
    cta: {
      title: "READY TO START?",
      label: "GET IN TOUCH",
      href: "#contact",
    },
  },
  howItWorks: {
    eyebrow: "HOW IT WORKS",
    title: "THREE STEPS TO START",
    steps: [
      {
        number: "01",
        title: "Get in touch",
        text: "Message us by email, WhatsApp, Instagram or Facebook and tell us your goal.",
      },
      {
        number: "02",
        title: "Pick your package",
        text: "Choose Lifestyle or Competition Prep and make your initial payment.",
      },
      {
        number: "03",
        title: "Get your plan and check in weekly",
        text: "Receive your meal and workout plan, then check in every week for adjustments.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTACT & GET STARTED",
    titleLine1: "LET'S BUILD",
    titleLine2: "A BETTER YOU",
    formTitle: "APPLY FOR COACHING",
    channels: [
      {
        icon: "mail" as const,
        label: "EMAIL",
        value: "jerri.vega@yahoo.de",
        href: "mailto:jerri.vega@yahoo.de",
        external: false,
      },
      {
        icon: "whatsapp" as const,
        label: "WHATSAPP",
        value: "0041 78 890 76 23",
        href: "https://wa.me/41788907623",
        external: true,
      },
      {
        icon: "instagram" as const,
        label: "INSTAGRAM",
        value: "@labscoachingph",
        href: "https://instagram.com/labscoachingph",
        external: true,
      },
      {
        icon: "facebook" as const,
        label: "FACEBOOK",
        value: "Labscoachingph",
        href: "https://facebook.com/Labscoachingph",
        external: true,
      },
    ],
    packageOptions: [
      {
        value: "lifestyle" as const,
        label: "Lifestyle Coaching — CHF 180 / month",
      },
      {
        value: "competition" as const,
        label: "Competition Prep & Off-Season — CHF 200 / month",
      },
      { value: "unsure" as const, label: "Not sure yet" },
    ],
  },
  footer: {
    copyrightSuffix: "#LABS Coaching. All prices in CHF.",
  },
} as const;

export type PackageId = (typeof site.packages.items)[number]["id"];
export type ContactPackageValue =
  (typeof site.contact.packageOptions)[number]["value"];
