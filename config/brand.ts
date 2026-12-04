/**
 * EduTrone brand configuration — single source of truth for name, copy,
 * palette and fonts. Components read colors from CSS tokens (globals.css);
 * the hex values here are for places that cannot read CSS variables
 * (OG images, emails, Stripe, charts rendered server-side).
 */
export const brand = {
  name: "EduTrone",
  nameParts: { lead: "Edu", highlight: "Trone" },
  tagline: "Enroll, engage, educate.",
  description:
    "EduTrone is the AI automation platform for schools, tutoring centers and academies — enrollment, attendance, gradebook, parent updates and at-risk alerts in one place.",
  parent: { name: "Evotrone", color: "#76E63A" },
  palette: {
    primary: "#6366F1",
    secondary: "#0E1030",
    accent: "#FDE047",
    background: "#080A1F",
    surface: "#14173A",
    success: "#22C55E",
    danger: "#F43F5E",
  },
  fonts: { heading: "Poppins", ui: "Inter" },
  pricing: [
    {
      id: "starter",
      name: "Starter",
      price: 79,
      students: "Up to 100 students",
      features: ["Enrollment & attendance", "Gradebook", "Parent portal", "AI parent updates", "Email support"],
    },
    {
      id: "pro",
      name: "Pro",
      price: 249,
      students: "Up to 1,000 students",
      highlighted: true,
      features: [
        "Everything in Starter",
        "At-risk alerts",
        "Quiz & lesson generator",
        "Automation builder",
        "SMS notifications",
        "Priority support",
      ],
    },
    {
      id: "institution",
      name: "Institution",
      price: null,
      students: "Unlimited students & campuses",
      features: ["Everything in Pro", "Multi-campus", "SSO & custom roles", "Custom domain & branding", "Dedicated success manager"],
    },
  ],
  trialDays: 14,
} as const;

export type Brand = typeof brand;
