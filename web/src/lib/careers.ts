/**
 * Open roles, as the client listed them in the December 2026 edits
 * (NewEdits.pdf, pages 24 to 29): a title, a description and the Google
 * Form each role applies through. Nothing else is published per role.
 */

export type Team = "creative" | "clients" | "marketing" | "finance" | "internship";

export const TEAMS: { id: Team | "all"; label: string }[] = [
  { id: "all", label: "All roles" },
  { id: "creative", label: "Creative" },
  { id: "clients", label: "Clients & growth" },
  { id: "marketing", label: "Marketing" },
  { id: "finance", label: "Finance" },
  { id: "internship", label: "Internship" },
];

export type Role = {
  slug: string;
  title: string;
  team: Team;
  summary: string;
  applyUrl: string;
};

export const HEAD_OFFICE = "Head office, Maadi";

export const roles: Role[] = [
  {
    slug: "2d-3d-designers",
    title: "2D & 3D Designers",
    team: "creative",
    summary:
      "We’re looking for creative and detail-oriented 2D & 3D Designers to join our team at Branding Gate. You’ll be responsible for developing engaging visual concepts, branding materials, exhibition booth designs, and event visuals, transforming creative ideas into high-quality designs that bring brands to life.",
    applyUrl: "https://forms.gle/G7h9qr9NuPgw8riQ7",
  },
  {
    slug: "account-manager",
    title: "Account Manager",
    team: "clients",
    summary:
      "We’re looking for an organized, proactive, and detail-oriented Account Manager to join our team at Branding Gate. You’ll be responsible for managing client relationships, coordinating with creative and marketing teams, overseeing projects from planning to execution, and ensuring smooth communication, timely delivery, and client satisfaction.",
    applyUrl: "https://forms.gle/JR4jb9STEqDBuG6P7",
  },
  {
    slug: "business-development",
    title: "Business Development",
    team: "clients",
    summary:
      "We’re looking for a motivated and results-driven Business Development professional to join our team at Branding Gate. You’ll be responsible for identifying new business opportunities, generating leads, building strong client relationships, and developing strategic partnerships to drive business growth and expand our presence in the market.",
    applyUrl: "https://forms.gle/eHkXRQqk9ofZw3cP8",
  },
  {
    slug: "marketing",
    title: "Marketing",
    team: "marketing",
    summary:
      "We’re looking for creative, strategic, and passionate Digital Marketing professionals to join our team at Branding Gate. You’ll be responsible for developing marketing strategies, managing social media platforms, creating engaging content, planning and executing digital campaigns, analyzing performance, and helping brands grow their online presence.",
    applyUrl: "https://forms.gle/5JshBCjRxaXjYNcy5",
  },
  {
    slug: "accountant",
    title: "Accountant",
    team: "finance",
    summary:
      "We’re looking for an organized, detail-oriented, and reliable Accountant to join our team at Branding Gate. You’ll be responsible for managing financial records, tracking expenses, handling invoices and payments, preparing financial reports, and ensuring accurate financial operations to support the company’s daily activities and business growth.",
    applyUrl: "https://forms.gle/3uKqBwMM6TtPZXS6A",
  },
  {
    slug: "internship-opportunities",
    title: "Internship Opportunities",
    team: "internship",
    summary:
      "We're always looking for curious, creative, and motivated individuals to join our internship program at Branding Gate. Whether you're a student, fresh graduate, or exploring a new career path, you'll have the opportunity to gain hands-on experience, work on real projects, develop your skills, and learn alongside our creative team. No specific age or academic year required. Just bring your passion and willingness to learn!",
    applyUrl: "https://forms.gle/eRwygRis2xTuBwe57",
  },
];
